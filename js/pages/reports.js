App.addPage({
  id: 'reports', title: 'Reports', group: 'Office',
  render() {
    const list = school.graded, little = school.current.filter(s => school.usesWords(s.classId)).map(s => school.average(s)).filter(g => g != null), grades = list.map(s => school.average(s)).filter(g => g != null), letters = ['A', 'B', 'C', 'D', 'F'].map(l => [l, grades.filter(g => school.letter(g) === l).length]);
    const passed = grades.filter(g => school.passed(g)).length;
    const days = Object.entries(school.attendance).filter(([, d]) => Object.keys(d).length).sort().slice(-10).map(([date, d]) => { const v = Object.values(d), p = v.filter(x => x !== 'A').length / v.length * 100; return [showDate(date), p, Math.round(p) + '%']; });
    return header('Reports', grades.length ? `${passed} of ${count(grades.length, 'student')} with grades are passing.` : 'Reports fill in as you add grades.', button('Download as spreadsheet', 'csv')) +
      `<div class="grid two"><section class="panel"><h2>Students by letter grade</h2>${bars(letters.map(([l, n]) => [l, n, String(n)]), Math.max(...letters.map(l => l[1])))}</section>
      <section class="panel"><h2>Attendance by day</h2>${days.length ? bars(days) : empty('Attendance has not been taken yet.')}</section>
      ${little.length ? `<section class="panel"><h2>Kindergarten progress</h2>${bars(WORD_MARKS.map(w => { const n = little.filter(g => wordMark(g) === w).length; return [w[1], n, String(n)]; }), little.length)}</section>` : ''}
      <section class="panel"><h2>Honour roll</h2>${grades.length ? `<ol class="list honour">${school.ranked(school.graded).filter(s => school.average(s) != null).slice(0, 5).map(s => `<li>${studentCell(s)}<b>${pct(school.average(s))}</b></li>`).join('')}</ol>` : empty('No grades yet.')}</section></div>
      <div class="filters below">${stagePicker()}</div><div class="grid two">${Stage.classes.map(cls => `<section class="panel"><h2>${esc(cls.name)}, course averages</h2>${school.coursesOf(cls.id).length ? bars(school.coursesOf(cls.id).map(c => { const v = school.courseAverage(c); return [c.name, v ?? 0, gradeText(v, cls.id)]; })) : empty('No courses yet.')}</section>`).join('')}</div>`;
  },
  actions: {
    csv() {
      // The quote mark in front of = + - @ stops spreadsheets running a cell as a formula.
      const cell = v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
      const rows = [['ID', 'Name', 'Class', 'Average', 'Letter', 'Attendance %', 'Fees owed', 'Graduated'].map(t), ...school.ranked(school.students.all).map(s => [s.id, s.name, s.graduated ? '' : school.className(s.classId), school.usesWords(s.classId) ? gradeText(school.average(s), s.classId) : school.average(s)?.toFixed(1), school.usesWords(s.classId) ? '' : school.letter(school.average(s)),
        school.attendanceRate(s.id)?.toFixed(0), school.fees.all.filter(f => f.studentId === s.id).reduce((n, f) => n + f.left, 0), s.graduationYear])];
      download(`students-${today()}.csv`, '\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n'), 'text/csv');
    },
  },
});
