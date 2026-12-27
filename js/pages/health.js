/* Health: the doctor keeps a card and a list of visits for each student. Students see only their own. */
const HealthList = { classId: '' };
const healthFields = [{ key: 'blood', label: 'Blood type', type: 'select', options: [['', 'Not known'], ...['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(x => [x, x])] },
  { key: 'allergies', label: 'Allergies' }, { key: 'conditions', label: 'Long-term conditions', type: 'textarea' }];
const visitsOf = id => school.visits.all.filter(v => v.studentId === id).sort((a, b) => b.date.localeCompare(a.date));

function healthCard(s) {
  const card = school.health[s.id] || {}, visits = visitsOf(s.id);
  const fact = (label, value) => `<div><dt>${label}</dt><dd>${esc(value || '–')}</dd></div>`;
  return `${Me.is('student') ? '' : `<a class="back" href="#/health">${icon('left')}All students</a>`}
  <section class="profile">${avatar(s, 110)}<div><h1 translate="no">${esc(s.name)}</h1><p>${esc(school.className(s.classId))}</p>
    <div class="row">${button(icon('plus') + 'Add visit', 'addVisit', { id: s.id })}${button('Edit health card', 'editHealth', { id: s.id }, 'quiet')}</div></div></section>
  <div class="grid two"><section class="panel"><h2>Health card</h2><dl class="facts">${fact('Blood type', card.blood)}${fact('Allergies', card.allergies)}${fact('Long-term conditions', card.conditions)}${fact('Parent or guardian', s.guardian)}${fact('Their phone', s.guardianPhone)}</dl></section>
  <section class="panel"><h2>Visits to the doctor</h2>${visits.length ? `<ul class="list">${visits.map(v => `<li><span><b>${esc(v.reason)}</b><small>${esc(v.care)}</small></span><div class="row"><time>${showDate(v.date)}</time>${iconButton('bin', 'Delete visit', 'deleteVisit', { id: v.id })}</div></li>`).join('')}</ul>` : empty('No visits yet.')}</section></div>`;
}
App.addPage({
  id: 'health', title: 'Health', group: 'Office',
  render(id) {
    if (Me.is('student')) return healthCard(school.students.find(Me.personId));
    const one = id && school.students.find(+id);
    if (one) return healthCard(one);
    const list = school.current.filter(s => !HealthList.classId || s.classId === +HealthList.classId).sort((a, b) => a.name.localeCompare(b.name));
    return header('Health', 'Only the doctor, the principal and the student can open a health card.') + `<div class="filters">${picker('healthClass', 'Class', [['', 'All classes'], ...classOptions()], HealthList.classId)}</div>
      <section class="panel">${table(['Student', 'Class', 'Blood type', 'Allergies', 'Last visit', ''], list.map(s => { const card = school.health[s.id] || {}, last = visitsOf(s.id)[0];
        return [studentCell(s, `#/health/${s.id}`), esc(school.className(s.classId)), esc(card.blood || '–'), card.allergies ? tag(card.allergies, 'warn') : '–', last ? showDate(last.date) : '–', button('Add visit', 'addVisit', { id: s.id }, 'quiet small')]; }), 'No students here yet.')}</section>`;
  },
  actions: {
    healthClass(_, el) { HealthList.classId = el.value; App.render(); },
    editHealth({ id }) { openForm({ title: 'Edit health card', fields: healthFields, values: school.health[id] || {}, onSave: v => { school.health[id] = v; toast('Saved.'); } }); },
    addVisit({ id }) {
      openForm({ title: 'Add visit', save: 'Add', values: { date: today() }, fields: [{ key: 'reason', label: 'Reason', required: true }, { key: 'care', label: 'What was done', type: 'textarea' }, { key: 'date', label: 'Date', type: 'date', required: true }],
        onSave: v => { school.visits.add({ ...v, studentId: +id }); toast('Visit added.'); } });
    },
    deleteVisit({ id }) { App.undoable('Visit deleted.', () => school.visits.remove(+id)); },
  },
});
