const homeworkFields = h => [{ key: 'title', label: 'Title', required: true }, { key: 'courseId', label: 'Course', type: 'select', options: courseOptions() }, { key: 'due', label: 'Due', type: 'date', required: true },
  { key: 'details', label: 'What to do', type: 'textarea', hint: 'Students can download this as a sheet.' },
  { key: 'file', label: h?.file ? 'Change the file' : 'Add a file', type: 'file', hint: h?.file ? `Now: ${h.file.name}` : 'A PDF, picture or document, up to 300 KB.' },
  ...(h?.file ? [{ key: 'drop', label: '', type: 'checks', options: [['yes', 'Remove the file']] }] : [])];
// Keeps the old file unless a new one was chosen or it was removed.
const homeworkValues = ({ file, drop, ...v }, h) => ({ ...v, file: file || (drop?.length ? null : h?.file ?? null) });

// A page students can open, print and write on.
function homeworkSheet(h) {
  const c = school.courses.find(h.courseId), line = label => `<p><b>${t(label)}:</b> ______________________________</p>`;
  return `<!DOCTYPE html><html lang="${Lang.now}" dir="${Lang.now === 'ar' ? 'rtl' : 'ltr'}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>${esc(h.title)}</title>
<style>body{font:18px/1.6 system-ui,sans-serif;max-width:700px;margin:40px auto;padding:0 20px;color:#330a18}h1{margin:0}hr{border:0;border-top:3px solid #b8153b;margin:20px 0}.task{white-space:pre-line}.lines{height:560px;background:repeating-linear-gradient(#0000 0 38px,#d9aab6 38px 39px)}</style>
<small>${esc(t(school.settings.schoolName))}</small><h1>${esc(t(h.title))}</h1><p>${esc(t(c.name))}, ${esc(t(school.className(c.classId)))}. ${t('Due')}: ${showDate(h.due)}</p>${line('Name')}<hr><p class="task">${esc(t(h.details || h.title))}</p><div class="lines"></div></html>`;
}
App.addPage({
  id: 'homework', title: 'Homework', group: 'Learning',
  render() {
    const own = Me.is('student'), courses = myCourses(), list = school.homework.all.filter(h => courses.some(c => c.id === h.courseId)).sort(byDate('due'));
    return header('Homework', own ? 'Download your homework, then hand it to your teacher.' : '', courses.length ? button(icon('plus') + 'Set homework', 'addHomework') : '') + `<section class="panel">${table(['Homework', 'Course', 'Due', 'Handed in', ''],
      list.map(h => {
        const c = school.courses.find(h.courseId), pupils = school.inClass(c.classId), done = pupils.filter(s => h.handedIn.includes(s.id)).length, finished = own ? h.handedIn.includes(Me.personId) : done && done === pupils.length;
        return [`<b>${esc(h.title)}</b>${h.details ? `<small>${esc(h.details)}</small>` : ''}`, esc(`${c.name}, ${school.className(c.classId)}`),
          `${showDate(h.due)} ${finished ? tag('Complete', 'good') : h.due < today() ? tag('Past due', 'bad') : ''}`,
          own ? (finished ? 'Yes' : 'Not yet') : button(`${done} of ${pupils.length}`, 'handIn', { id: h.id }, 'quiet small'),
          `<div class="row end">${button(icon('download') + 'Download', 'getHomework', { id: h.id }, 'small')}${iconButton('edit', `Edit ${h.title}`, 'editHomework', { id: h.id })}${iconButton('bin', `Delete ${h.title}`, 'deleteHomework', { id: h.id })}</div>`];
      }), courses.length || own ? 'No homework set.' : Me.is('teacher') ? 'You have no classes yet.' : 'Add a course first, in Classes and courses.')}</section>`;
  },
  actions: {
    getHomework({ id }) {
      const h = school.homework.find(+id);
      if (!h || !myCourses().some(c => c.id === h.courseId)) return;
      if (h.file?.url?.startsWith('data:')) return downloadLink(h.file.name, h.file.url);
      download(`${t(h.title).replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'homework'}.html`, homeworkSheet(h), 'text/html');
    },
    addHomework: () => openForm({ title: 'Set homework', save: 'Set homework', fields: homeworkFields(), values: { due: isoDate(addDays(new Date(), 7)) }, onSave: v => { school.homework.add(homeworkValues(v)); toast('Homework set.'); } }),
    editHomework({ id }) { const h = school.homework.find(+id); openForm({ title: 'Edit homework', fields: homeworkFields(h), values: { ...h, file: '', drop: [] }, onSave: v => { school.homework.update(h.id, homeworkValues(v, h)); toast('Saved.'); } }); },
    deleteHomework({ id }) { App.undoable('Homework deleted.', () => school.homework.remove(+id)); },
    handIn({ id }) {
      const h = school.homework.find(+id), list = school.inClass(school.courses.find(h.courseId).classId);
      if (!list.length) return toast('No students in this class yet.');
      openForm({ title: 'Who handed it in?', values: h, fields: [{ key: 'handedIn', label: h.title, type: 'checks', options: list.map(s => [s.id, s.name]) }], onSave: v => { school.homework.update(h.id, v); } });
    },
  },
});
