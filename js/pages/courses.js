/* Classes (groups of students) and the courses each class takes. */
const courseFields = () => [
  { key: 'name', label: 'Course name', required: true },
  { key: 'classId', label: 'Class', type: 'select', options: classOptions(), half: true },
  { key: 'teacherId', label: 'Teacher', type: 'select', options: [['', 'Not chosen'], ...school.teachers.all.map(t => [t.id, t.name])], half: true },
  { key: 'room', label: 'Room', half: true },
];
const classFields = [{ key: 'name', label: 'Class name', required: true }, { key: 'stage', label: 'Part of the school', type: 'select', options: STAGES.map(s => [s, s]), hint: 'Kindergarten uses words instead of percentages.' }];
App.addPage({
  id: 'courses', title: 'Classes and courses', group: 'Learning',
  render: () => header('Classes and courses', '', button(icon('plus') + 'Add class', 'addClass', {}, 'quiet') + (school.classes.size ? button(icon('plus') + 'Add course', 'addCourse') : '')) +
    `<div class="filters">${stagePicker()}</div>` + (Stage.classes.map(cls => `<section class="panel"><div class="panel-head"><h2><svg width="30" height="30" viewBox="-20 -20 40 40" aria-hidden="true">${flower(cls.id, classColor(cls.id), 17)}</svg>${esc(cls.name)} <small>${count(school.inClass(cls.id).length, 'student')}</small></h2>
      <div class="row">${iconButton('edit', `Edit ${cls.name}`, 'editClass', { id: cls.id })}${iconButton('bin', `Delete ${cls.name}`, 'deleteClass', { id: cls.id })}</div></div>
      ${table(['Course', 'Teacher', 'Room', 'Class average', ''], school.coursesOf(cls.id).map(c => [`<a href="#/grades/${c.id}"><b>${esc(c.name)}</b></a>`, esc(school.teachers.find(c.teacherId)?.name || 'Not chosen'), esc(c.room || '–'), gradeText(school.courseAverage(c), cls.id),
        `<div class="row end">${iconButton('edit', `Edit ${c.name}`, 'editCourse', { id: c.id })}${iconButton('bin', `Delete ${c.name}`, 'deleteCourse', { id: c.id })}</div>`]), 'No courses in this class yet.')}</section>`).join('') || empty('Start by adding a class, such as Grade 10.')),
  actions: {
    addClass: () => openForm({ title: 'Add a class', save: 'Add class', fields: classFields, values: { stage: Stage.now || 'Primary' }, onSave: v => {
      const used = school.classes.all.filter(c => c.stage === v.stage).map(c => c.color);
      const free = CLASS_COLORS.findIndex((_, i) => !used.includes(i));
      school.classes.add({ ...v, color: free < 0 ? used.length : free }); Stage.chosen = v.stage; toast('Class added.'); } }),
    editClass({ id }) { const c = school.classes.find(+id); openForm({ title: 'Edit class', fields: classFields, values: c, onSave: v => { school.classes.update(c.id, v); toast('Saved.'); } }); },
    deleteClass({ id }) {
      const c = school.classes.find(+id);
      App.undoable(`${c.name} and its courses deleted. Its students were kept.`, () => {
        school.coursesOf(c.id).forEach(x => school.removeCourse(x.id));
        school.inClass(c.id).forEach(s => s.classId = null);
        school.classes.remove(c.id);
      });
    },
    addCourse: () => openForm({ title: 'Add a course', save: 'Add course', fields: courseFields(), values: { classId: Stage.classes[0]?.id }, onSave: v => {
      const c = school.courses.add({ ...v, teacherId: v.teacherId || null });
      school.courses.update(c.id, { assessments: [{ id: `${c.id}-${Date.now()}`, name: 'Final exam', weight: 100 }] }); toast('Course added.'); } }),
    editCourse({ id }) { const c = school.courses.find(+id); openForm({ title: `Edit ${c.name}`, fields: courseFields(), values: c, onSave: v => { school.courses.update(c.id, { ...v, teacherId: v.teacherId || null }); toast('Saved.'); } }); },
    deleteCourse({ id }) { const c = school.courses.find(+id); App.undoable(`${c.name} deleted.`, () => school.removeCourse(c.id)); },
  },
});
