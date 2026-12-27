/* Gradebook: type marks straight into the table. Averages update as you go. */
const assessmentFields = [{ key: 'name', label: 'Name', required: true }, { key: 'weight', label: 'Weight', type: 'number', required: true, min: 1, max: 100, hint: 'How much it counts compared with the others.' }];
function wordSelect(a, s) {
  const mark = school.marks[a.id]?.[s.id];
  return `<select id="m-${esc(a.id)}-${s.id}" data-change="mark" data-a="${esc(a.id)}" data-s="${s.id}" aria-label="${esc(a.name)}, ${esc(s.name)}">${options([['', 'Not marked'], ...WORD_MARKS], mark == null ? '' : wordMark(mark)[0])}</select>`;
}
App.addPage({
  id: 'grades', title: 'Grades', group: 'Learning',
  render(id) {
    const course = myCourses().find(c => c.id === Number(id)) || school.courses.find(courseOptions()[0]?.[0]);
    if (!course) return header('Grades') + empty(Me.is('teacher') ? 'You have no classes yet.' : 'Add a course first, in Classes and courses.');
    this.course = course;
    const words = school.usesWords(course.classId);
    const list = school.inClass(course.classId).sort((a, b) => a.name.localeCompare(b.name));
    return header('Grades', words ? 'Choose how each child is doing. It saves by itself.' : 'Type a mark from 0 to 100. It saves by itself.', button(icon('plus') + 'Add assessment', 'addAssessment')) +
      `<div class="filters">${picker('gradeClass', 'Class', classOptions().filter(([c]) => myCoursesOf(c).length), course.classId)}${picker('gradeCourse', 'Course', myCoursesOf(course.classId).map(c => [c.id, c.name]), course.id)}</div><section class="panel">
      ${!course.assessments.length ? empty('No assessments yet. Add one to start marking.') : !list.length ? empty('No students in this class yet.') : `<div class="scroll"><table class="marks"><thead><tr><th>Student</th>${course.assessments.map(a =>
        `<th><button class="link" data-act="editAssessment" data-id="${esc(a.id)}">${esc(a.name)}<small>Weight ${a.weight}</small></button></th>`).join('')}<th>Grade</th></tr></thead><tbody>
      ${list.map(s => `<tr><td>${studentCell(s)}</td>${course.assessments.map(a => words ? `<td>${wordSelect(a, s)}</td>` : `<td><input id="m-${esc(a.id)}-${s.id}" type="number" min="0" max="100" step="any" value="${school.marks[a.id]?.[s.id] ?? ''}" data-change="mark" data-a="${esc(a.id)}" data-s="${s.id}" aria-label="${esc(a.name)} mark for ${esc(s.name)}"></td>`).join('')}
        <td id="g-${s.id}"><b>${gradeText(school.courseGrade(s.id, course), course.classId)}</b></td></tr>`).join('')}</tbody></table></div>`}</section>`;
  },
  actions: {
    gradeClass: (_, el) => location.hash = `#/grades/${myCoursesOf(+el.value)[0].id}`,
    gradeCourse: (_, el) => location.hash = `#/grades/${el.value}`,
    mark({ a, s }, el) {
      try {
        if (el.validity.badInput) checkGrade('x');
        school.setMark(a, +s, el.value);
        App.save();
        $(`#g-${s}`).innerHTML = `<b>${gradeText(school.courseGrade(+s, App.page.course), App.page.course.classId)}</b>`;
      } catch (err) { el.value = school.marks[a]?.[s] ?? ''; toast(err.message); }
    },
    addAssessment() { const c = App.page.course; openForm({ title: `New assessment in ${c.name}`, save: 'Add', values: { weight: 20 }, fields: assessmentFields,
      onSave: v => school.courses.update(c.id, { assessments: [...c.assessments, { id: `${c.id}-${Date.now()}`, ...v }] }) }); },
    editAssessment({ id }) {
      const c = App.page.course, a = c.assessments.find(x => x.id === id);
      openForm({ title: `Edit ${a.name}`, values: a, fields: assessmentFields, onSave: v => school.courses.update(c.id, { assessments: c.assessments.map(x => x.id === id ? { ...x, ...v } : x) }) });
      $('#dialog .row.end').insertAdjacentHTML('afterbegin', `<button type="button" class="btn quiet" data-act="deleteAssessment" data-id="${esc(id)}">Delete</button>`);
    },
    deleteAssessment({ id }) {
      const c = App.page.course; $('#dialog').close();
      App.undoable('Assessment and its marks deleted.', () => { delete school.marks[id]; school.courses.update(c.id, { assessments: c.assessments.filter(x => x.id !== id) }); });
    },
  },
});
