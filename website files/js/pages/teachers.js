const teacherFields = [
  { key: 'name', label: 'Full name', required: true }, { key: 'subject', label: 'Subject' },
  { key: 'email', label: 'Email', type: 'email', half: true }, { key: 'phone', label: 'Phone', type: 'tel', half: true },
];
App.addPage({
  id: 'teachers', title: 'Teachers', group: 'People',
  render: () => header('Teachers', '', button(icon('plus') + 'Add teacher', 'addTeacher')) + `<section class="panel">${table(['Name', 'Subject', 'Teaches', 'Contact', ''],
    school.teachers.all.map(t => [`<b>${esc(t.name)}</b>`, esc(t.subject || '–'),
      school.courses.all.filter(c => c.teacherId === t.id).map(c => esc(`${c.name}, ${school.className(c.classId)}`)).join('<br>') || 'No courses yet',
      [t.email, t.phone].filter(Boolean).map(esc).join('<br>') || '–',
      `<div class="row end">${iconButton('edit', `Edit ${t.name}`, 'editTeacher', { id: t.id })}${iconButton('bin', `Delete ${t.name}`, 'deleteTeacher', { id: t.id })}</div>`]), 'No teachers yet.')}</section>`,
  actions: {
    addTeacher: () => openForm({ title: 'Add a teacher', save: 'Add teacher', fields: teacherFields, onSave: v => { school.teachers.add(v); toast('Teacher added.'); } }),
    editTeacher({ id }) { const t = school.teachers.find(+id); openForm({ title: `Edit ${t.name}`, fields: teacherFields, values: t, onSave: v => { school.teachers.update(t.id, v); toast('Saved.'); } }); },
    deleteTeacher({ id }) { const t = school.teachers.find(+id); App.undoable(`${t.name} deleted.`, () => school.removeTeacher(t.id)); },
  },
});
