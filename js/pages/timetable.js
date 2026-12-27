const Week = { classId: null };
App.addPage({
  id: 'timetable', title: 'Timetable', group: 'School day',
  render() {
    // A teacher starts with their own week, across all their classes.
    const choices = [...(Me.is('teacher') ? [['mine', 'My lessons']] : []), ...classOptions()];
    if (!choices.some(([id]) => id === Week.classId)) Week.classId = choices[0]?.[0] ?? null;
    const mine = Week.classId === 'mine', may = Me.edits('timetable');
    if (!Week.classId) return header('Timetable') + empty(Me.is('principal') ? 'Add a class first, in Classes and courses.' : 'You have no classes yet.');
    const cell = (d, p) => {
      const l = school.lessons.all.find(x => { const c = school.courses.find(x.courseId); return x.day === d && x.period === p && (mine ? c?.teacherId === Me.personId : c?.classId === Week.classId); }), c = l && school.courses.find(l.courseId);
      if (!may) return `<td><div class="slot${c ? ' full' : ''}">${c ? `<b>${esc(c.name)}</b><small>${esc(mine ? school.className(c.classId) : c.room)}</small>` : ''}</div></td>`;
      return `<td><button class="slot${c ? ' full' : ''}" data-act="editLesson" data-d="${d}" data-p="${p}" aria-label="${dayNames()[d]}, ${esc(school.settings.periods[p])}, ${c ? esc(c.name) : 'free'}">${c ? `<b>${esc(c.name)}</b><small>${esc(c.room)}</small>` : icon('plus')}</button></td>`;
    };
    return header('Timetable', may ? 'Choose a space to add or change a lesson.' : '') + `<div class="filters">${Me.is('student') ? '' : picker('weekClass', 'Class', choices, Week.classId)}</div>
      <section class="panel"><div class="scroll"><table class="week"><thead><tr><th>Time</th>${dayNames().map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>
      ${school.settings.periods.map((t, p) => `<tr><th>${esc(t)}</th>${[0, 1, 2, 3, 4].map(d => cell(d, p)).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  },
  actions: {
    weekClass(_, el) { Week.classId = +el.value || el.value; App.render(); },
    editLesson({ d, p }) {
      const l = school.lessons.all.find(x => x.day === +d && x.period === +p && school.courses.find(x.courseId)?.classId === Week.classId);
      openForm({ title: `${dayNames()[d]}, ${school.settings.periods[p]}`, values: { courseId: l?.courseId },
        fields: [{ key: 'courseId', label: 'Course', type: 'select', options: [['', 'Free period'], ...school.coursesOf(Week.classId).map(c => [c.id, c.name])] }],
        onSave: v => v.courseId ? school.placeLesson(v.courseId, +d, +p) : school.clearLesson(Week.classId, +d, +p) });
    },
  },
});
