/* Exams and deadlines: the exam schedule, the quiz timeline and the project deadlines.
   Teachers plan them for their own courses. Students see the ones for their class. */
const TestList = { classId: '', show: 'next' };
const TEST_KINDS = { Exam: 'Exams', Quiz: 'Quizzes', Project: 'Projects' };
const testCourse = x => school.courses.find(x.courseId);
const myTests = () => school.tests.all.filter(x => myCourses().some(c => c.id === x.courseId)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
// Rounded, because a day is an hour longer or shorter when the clocks change.
const daysLeft = date => Math.round((parseDate(date) - parseDate(today())) / 86400000);
const countdown = date => {
  const n = daysLeft(date);
  return n < 0 ? tag('Finished') : n === 0 ? tag('Today', 'bad') : n === 1 ? tag('Tomorrow', 'warn') : tag(`${n} days left`, n <= 7 ? 'warn' : 'good');
};
const testFields = () => [
  { key: 'kind', label: 'Type', type: 'select', options: Object.keys(TEST_KINDS).map(k => [k, k]), half: true }, { key: 'courseId', label: 'Course', type: 'select', options: courseOptions(), half: true },
  { key: 'title', label: 'Title', required: true, hint: 'For example: Chapter 3, or Final exam.' },
  { key: 'date', label: 'Date', type: 'date', required: true, half: true }, { key: 'time', label: 'Time', type: 'time', half: true, hint: 'Exams need a time.' },
  { key: 'room', label: 'Room', half: true }, { key: 'details', label: 'What to study or do', type: 'textarea' },
];
// A class cannot sit two exams at once.
function checkTest(v, id) {
  if (v.kind !== 'Exam') return v;
  if (!v.time) throw new Error('Choose a time for the exam.');
  const { classId } = testCourse(v), other = school.tests.all.find(x => x.id !== id && x.kind === 'Exam' && x.date === v.date && x.time === v.time && testCourse(x).classId === classId);
  if (other) throw new Error(`${school.className(classId)} already has an exam then: ${testCourse(other).name}.`);
  return v;
}

App.addPage({
  id: 'exams', title: 'Exams and deadlines', group: 'School day',
  render() {
    const own = Me.is('student'), past = TestList.show === 'past';
    if (!classOptions().some(([id]) => id === TestList.classId)) TestList.classId = '';
    let list = myTests().filter(x => (x.date < today()) === past && (!TestList.classId || testCourse(x).classId === TestList.classId));
    if (past) list = list.reverse();
    const of = kind => list.filter(x => x.kind === kind);
    const where = x => esc(own ? testCourse(x).name : `${testCourse(x).name}, ${school.className(testCourse(x).classId)}`);
    const tools = x => `<div class="row end">${iconButton('edit', `Edit ${x.title}`, 'editTest', { id: x.id })}${iconButton('bin', `Delete ${x.title}`, 'deleteTest', { id: x.id })}</div>`;
    const details = x => x.details ? `<small>${esc(x.details)}</small>` : '';
    return header('Exams and deadlines', own ? 'Everything you need to get ready for.' : '', myCourses().length ? button(icon('plus') + 'Add exam, quiz or project', 'addTest') : '') +
      `<div class="filters">${own ? '' : picker('testClass', 'Class', [['', 'All classes'], ...classOptions()], TestList.classId)}${picker('testShow', 'Show', [['next', 'Coming up'], ['past', 'Finished']], TestList.show)}</div>
      <section class="panel"><h2>Exam schedule</h2>${table(['Date', 'Time', 'Exam', 'Room', 'Days left', ''], of('Exam').map(x => [`<b>${showDate(x.date)}</b>`, esc(x.time), `<b>${where(x)}</b><small>${esc(x.title)}</small>${details(x)}`, esc(x.room || '–'), countdown(x.date), tools(x)]), 'No exams here.')}</section>
      <div class="grid two"><section class="panel"><h2>Quiz timeline</h2>${of('Quiz').length ? `<ol class="timeline">${of('Quiz').map(x => `<li>
        <svg width="34" height="34" viewBox="-20 -20 40 40" aria-hidden="true">${flower(x.id, classColor(testCourse(x).classId), 17)}</svg>
        <div><time>${showDate(x.date)}${x.time ? `, ${esc(x.time)}` : ''}</time><b>${where(x)}</b><small>${esc(x.title)}</small>${details(x)}</div>${countdown(x.date)}${tools(x)}</li>`).join('')}</ol>` : empty('No quizzes here.')}</section>
      <section class="panel"><h2>Project deadlines</h2>${of('Project').length ? `<ul class="list">${of('Project').map(x => `<li><span><b>${esc(x.title)}</b><small>${where(x)}</small>${details(x)}</span><div class="row"><time>${showDate(x.date)}</time>${countdown(x.date)}${tools(x)}</div></li>`).join('')}</ul>` : empty('No projects here.')}</section></div>`;
  },
  actions: {
    testClass(_, el) { TestList.classId = +el.value || ''; App.render(); },
    testShow(_, el) { TestList.show = el.value; App.render(); },
    addTest: () => openForm({ title: 'Add exam, quiz or project', save: 'Add', fields: testFields(), values: { date: isoDate(addDays(new Date(), 7)), time: '09:00', courseId: myCoursesOf(TestList.classId)[0]?.id },
      onSave: v => { school.tests.add(checkTest(v)); toast('Added to the schedule.'); } }),
    editTest({ id }) { const x = school.tests.find(+id); openForm({ title: `Edit ${x.title}`, fields: testFields(), values: x, onSave: v => { school.tests.update(x.id, checkTest(v, x.id)); toast('Saved.'); } }); },
    deleteTest({ id }) { App.undoable('Removed from the schedule.', () => school.tests.remove(+id)); },
  },
});
