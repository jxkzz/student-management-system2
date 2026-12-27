/* Students: the list, each student's profile, and the printable report card. */

const studentFields = () => [
  { key: 'name', label: 'Full name', required: true },
  { key: 'classId', label: 'Class', type: 'select', options: [['', 'No class'], ...classOptions()], half: true },
  { key: 'startingGrade', label: 'Grade so far (0 to 100)', type: 'number', min: 0, max: 100, step: 'any', half: true, hint: 'Used until they have marks. Kindergarten shows it in words.' },
  { key: 'email', label: 'Email', type: 'email', half: true }, { key: 'phone', label: 'Phone', type: 'tel', half: true },
  { key: 'guardian', label: 'Parent or guardian', half: true }, { key: 'guardianPhone', label: 'Their phone', type: 'tel', half: true },
  { key: 'birthday', label: 'Birthday', type: 'date', half: true },
  { key: 'notes', label: 'Notes', type: 'textarea' },
];
const StudentList = { query: '', classId: '', sort: 'grade' };

function studentRows() {
  const { query, classId, sort } = StudentList;
  let list = classId === 'graduated' ? school.students.all.filter(s => s.graduated) : myStudents();
  if (classId && classId !== 'graduated') list = list.filter(s => s.classId === Number(classId));
  list = school.students.search(query, list);
  list = sort === 'grade' ? school.ranked(list) : list.sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : a.id - b.id);
  return table(['Student', 'Class', 'Average', 'Attendance', 'Status', ''], list.map(s => {
    const g = school.average(s), a = school.attendanceRate(s.id);
    return [studentCell(s), s.graduated ? `Graduated ${s.graduationYear}` : esc(school.className(s.classId)), `<b>${gradeText(g, s.classId)}</b>`, a == null ? '–' : Math.round(a) + '%', school.usesWords(s.classId) ? tag(g == null ? 'No marks' : 'Kindergarten') : gradeTag(g),
      `<div class="row end">${iconButton('edit', `Edit ${s.name}`, 'editStudent', { id: s.id })}${iconButton('bin', `Delete ${s.name}`, 'deleteStudent', { id: s.id })}</div>`];
  }), query ? 'No student matches that name or ID.' : 'No students here yet.');
}

function studentProfile(s) {
  const words = school.usesWords(s.classId);
  const courses = school.coursesOf(s.classId), g = school.average(s), a = school.attendanceRate(s.id);
  const fees = school.fees.all.filter(f => f.studentId === s.id), owed = fees.reduce((n, f) => n + f.left, 0);
  const loans = school.books.all.flatMap(b => b.loans.filter(l => l.studentId === s.id).map(l => [b, l]));
  const days = Object.entries(school.attendance).filter(([, d]) => d[s.id]).sort().slice(-10);
  const fact = (label, value) => value ? `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>` : '';
  const showFees = Me.sees('fees'), own = Me.is('student');
  return `${own ? '' : `<a class="back" href="#/students">${icon('left')}All students</a>`}
  <section class="profile">${avatar(s, 150)}<div><h1 translate="no">${esc(s.name)}</h1>
    <p>ID ${s.id}, ${s.graduated ? `graduated ${s.graduationYear}` : esc(school.className(s.classId))}</p>
    <div class="row">${button('Edit', 'editStudent', { id: s.id })}${button('Report card', 'reportCard', { id: s.id }, 'quiet')}${s.graduated ? '' : button('Graduate', 'graduate', { id: s.id }, 'quiet')}${button('Delete', 'deleteStudent', { id: s.id }, 'quiet')}</div></div>
    <dl class="figures"><div><dt>${words ? 'Progress' : 'Average'}</dt><dd>${g == null ? '–' : gradeText(g, s.classId)} <small>${words ? '' : school.letter(g)}</small></dd></div><div><dt>Attendance</dt><dd>${a == null ? '–' : Math.round(a) + '%'}</dd></div>${showFees ? `<div><dt>Fees owed</dt><dd>${money(owed)}</dd></div>` : ''}</dl></section>
  <div class="grid two">
    <section class="panel"><h2>Grades</h2>${courses.length && words ? `<ul class="list">${courses.map(c => `<li><b>${esc(c.name)}</b>${gradeTag(school.courseGrade(s.id, c), s.classId)}</li>`).join('')}</ul>` : courses.length ? bars(courses.map(c => { const v = school.courseGrade(s.id, c); return [c.name, v ?? 0, pct(v)]; })) : empty(s.graduated ? 'Final average is kept above.' : 'No courses for this class yet.')}</section>
    <section class="panel"><h2>Details</h2><dl class="facts">${fact('Email', s.email)}${fact('Phone', s.phone)}${fact('Birthday', s.birthday && parseDate(s.birthday).toLocaleDateString(Lang.locale, { dateStyle: 'long' }))}${fact('Parent or guardian', s.guardian)}${fact('Their phone', s.guardianPhone)}${own ? '' : fact('Notes', s.notes)}</dl>${s.email || s.phone || s.guardian || s.notes || s.birthday || s.guardianPhone ? '' : empty('Nothing added yet.')}</section>
    <section class="panel"><h2>Last ${days.length || ''} school days</h2>${days.length ? `<div class="days">${days.map(([d, v]) => `<span class="day-${v[s.id]}" title="${showDate(d)}"><b>${{ P: 'Here', L: 'Late', A: 'Away' }[v[s.id]]}</b><small>${parseDate(d).toLocaleDateString(Lang.locale, { day: 'numeric', month: 'short' })}</small></span>`).join('')}</div>` : empty('Attendance has not been taken yet.')}</section>
    <section class="panel"><h2>Library books</h2>${loans.length ? `<ul class="list">${loans.map(([b, l]) => `<li><b>${esc(b.title)}</b><time>Due ${showDate(l.due)}</time></li>`).join('')}</ul>` : empty('No books borrowed.')}</section>
  </div>`;
}

App.addPage({
  id: 'students', title: 'Students', group: 'People',
  render(id) {
    if (Me.is('student')) return studentProfile(school.students.find(Me.personId));
    if (id) {
      const found = school.students.find(Number(id)), s = found && studentLink(found) ? found : null;
      return s ? studentProfile(s) : header('Student not found', 'They may have been deleted.', '<a class="btn" href="#/students">All students</a>');
    }
    return header('Students', `${count(myStudents().length, 'student')} in ${Me.is('teacher') ? 'your classes' : 'school'}`, button(icon('plus') + 'Add student', 'addStudent')) +
      `<div class="filters"><label class="picker" for="find-student"><span>Name or ID</span><input id="find-student" type="search" value="${esc(StudentList.query)}" data-input="findStudent"></label>
      ${picker('studentClass', 'Class', [['', 'All classes'], ...classOptions(), ...(Me.is('teacher') ? [] : [['graduated', 'Graduated']])], StudentList.classId)}
      ${picker('studentSort', 'Sort by', [['grade', 'Highest average'], ['name', 'Name'], ['id', 'ID']], StudentList.sort)}</div>
      <section class="panel" id="student-list">${studentRows()}</section>`;
  },
  actions: {
    findStudent(_, el) { StudentList.query = el.value; $('#student-list').innerHTML = studentRows(); },
    studentClass(_, el) { StudentList.classId = el.value; $('#student-list').innerHTML = studentRows(); },
    studentSort(_, el) { StudentList.sort = el.value; $('#student-list').innerHTML = studentRows(); },
    addStudent() {
      openForm({ title: 'Add a student', save: 'Add student', fields: studentFields(), values: { classId: Number(StudentList.classId) || school.classList[0]?.id },
        onSave: v => { const s = school.students.add({ ...v, classId: v.classId || null }); toast(`${s.name} added with ID ${s.id}.`); } });
    },
    editStudent({ id }) {
      const s = school.students.find(Number(id));
      const fields = studentFields().filter(f => !(s.graduated && f.key === 'classId'));
      openForm({ title: `Edit ${s.name}`, fields, values: s, onSave: v => { school.students.update(s.id, s.graduated ? v : { ...v, classId: v.classId || null }); toast('Saved.'); } });
    },
    deleteStudent({ id }) {
      const s = school.students.find(Number(id));
      App.undoable(`${s.name} deleted.`, () => { school.removeStudent(s.id); if (App.param) location.hash = '#/students'; });
    },
    graduate({ id }) {
      const s = school.students.find(Number(id));
      openForm({ title: `Graduate ${s.name}`, save: 'Graduate', values: { year: new Date().getFullYear() },
        fields: [{ key: 'year', label: 'Graduation year', type: 'number', required: true, min: 1950, max: 2100, hint: 'Their final average is kept and they leave their class.' }],
        onSave: v => { school.graduate(s.id, v.year); toast(`Congratulations, ${s.name}!`); } });
    },
    reportCard({ id }) {
      const s = school.students.find(Number(id));
      if (!studentLink(s)) return;
      const g = school.average(s), a = school.attendanceRate(s.id), words = school.usesWords(s.classId);
      openDialog(`<div class="report"><div class="dialog-head"><div><h2>${esc(school.settings.schoolName)}</h2><p>Report card, ${new Date().toLocaleDateString(Lang.locale, { dateStyle: 'long' })}</p></div>${iconButton('close', 'Close', 'closeDialog')}</div>
        <div class="who big">${avatar(s, 74)}<span><b>${esc(s.name)}</b><small>ID ${s.id}, ${s.graduated ? `graduated ${s.graduationYear}` : esc(school.className(s.classId))}</small></span></div>
        ${table(['Course', 'Teacher', words ? 'Progress' : 'Grade', ...(words ? [] : ['Letter'])], school.coursesOf(s.classId).map(c => { const v = school.courseGrade(s.id, c);
          return [esc(c.name), esc(school.teachers.find(c.teacherId)?.name || '–'), gradeText(v, s.classId), ...(words ? [] : [school.letter(v)])]; }), 'No course grades to show.')}
        <dl class="figures"><div><dt>${words ? 'Progress' : 'Average'}</dt><dd>${g == null ? '–' : gradeText(g, s.classId)}</dd></div>${words ? '' : `<div><dt>Letter</dt><dd>${school.letter(g)}</dd></div>`}<div><dt>Attendance</dt><dd>${a == null ? '–' : Math.round(a) + '%'}</dd></div></dl>
        <div class="row end no-print">${button('Print or save as PDF', 'print')}</div></div>`);
    },
  },
});
