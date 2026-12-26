const homeworkFields = () => [{ key: 'title', label: 'Title', required: true }, { key: 'courseId', label: 'Course', type: 'select', options: courseOptions() }, { key: 'due', label: 'Due', type: 'date', required: true }, { key: 'details', label: 'Details', type: 'textarea' }];
App.addPage({
  id: 'homework', title: 'Homework', group: 'Learning',
  render: () => header('Homework', '', school.courses.size ? button(icon('plus') + 'Set homework', 'addHomework') : '') + `<section class="panel">${table(['Homework', 'Course', 'Due', 'Handed in', ''],
    school.homework.all.sort(byDate('due')).map(h => {
      const c = school.courses.find(h.courseId), list = school.inClass(c.classId), done = list.filter(s => h.handedIn.includes(s.id)).length;
      return [`<b>${esc(h.title)}</b>${h.details ? `<small>${esc(h.details)}</small>` : ''}`, esc(`${c.name}, ${school.className(c.classId)}`),
        `${showDate(h.due)} ${done === list.length && done ? tag('Complete', 'good') : h.due < today() ? tag('Past due', 'bad') : ''}`,
        button(`${done} of ${list.length}`, 'handIn', { id: h.id }, 'quiet small'),
        `<div class="row end">${iconButton('edit', `Edit ${h.title}`, 'editHomework', { id: h.id })}${iconButton('bin', `Delete ${h.title}`, 'deleteHomework', { id: h.id })}</div>`];
    }), school.courses.size ? 'No homework set.' : 'Add a course first, in Classes and courses.')}</section>`,
  actions: {
    addHomework: () => openForm({ title: 'Set homework', save: 'Set homework', fields: homeworkFields(), values: { due: isoDate(addDays(new Date(), 7)) }, onSave: v => { school.homework.add(v); toast('Homework set.'); } }),
    editHomework({ id }) { const h = school.homework.find(+id); openForm({ title: 'Edit homework', fields: homeworkFields(), values: h, onSave: v => { school.homework.update(h.id, v); toast('Saved.'); } }); },
    deleteHomework({ id }) { App.undoable('Homework deleted.', () => school.homework.remove(+id)); },
    handIn({ id }) {
      const h = school.homework.find(+id), list = school.inClass(school.courses.find(h.courseId).classId);
      if (!list.length) return toast('No students in this class yet.');
      openForm({ title: 'Who handed it in?', values: h, fields: [{ key: 'handedIn', label: h.title, type: 'checks', options: list.map(s => [s.id, s.name]) }], onSave: v => school.homework.update(h.id, v) });
    },
  },
});
