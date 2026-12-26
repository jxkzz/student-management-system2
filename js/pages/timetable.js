const Week = { classId: null };
App.addPage({
  id: 'timetable', title: 'Timetable', group: 'School day',
  render() {
    if (!school.classes.find(Week.classId)) Week.classId = school.classList[0]?.id ?? null;
    if (!school.classes.size) return header('Timetable') + empty('Add a class first, in Classes and courses.');
    const cell = (d, p) => {
      const l = school.lessons.all.find(x => x.day === d && x.period === p && school.courses.find(x.courseId)?.classId === Week.classId), c = l && school.courses.find(l.courseId);
      return `<td><button class="slot${c ? ' full' : ''}" data-act="editLesson" data-d="${d}" data-p="${p}" aria-label="${dayNames()[d]} ${esc(school.settings.periods[p])}, ${c ? esc(c.name) : 'free'}">${c ? `<b>${esc(c.name)}</b><small>${esc(c.room)}</small>` : icon('plus')}</button></td>`;
    };
    return header('Timetable', 'Choose a space to add or change a lesson.') + `<div class="filters">${picker('weekClass', 'Class', classOptions(), Week.classId)}</div>
      <section class="panel"><div class="scroll"><table class="week"><thead><tr><th>Time</th>${dayNames().map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>
      ${school.settings.periods.map((t, p) => `<tr><th>${esc(t)}</th>${[0, 1, 2, 3, 4].map(d => cell(d, p)).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  },
  actions: {
    weekClass(_, el) { Week.classId = +el.value; App.render(); },
    editLesson({ d, p }) {
      const l = school.lessons.all.find(x => x.day === +d && x.period === +p && school.courses.find(x.courseId)?.classId === Week.classId);
      openForm({ title: `${dayNames()[d]}, ${school.settings.periods[p]}`, values: { courseId: l?.courseId },
        fields: [{ key: 'courseId', label: 'Course', type: 'select', options: [['', 'Free period'], ...school.coursesOf(Week.classId).map(c => [c.id, c.name])] }],
        onSave: v => v.courseId ? school.placeLesson(v.courseId, +d, +p) : school.clearLesson(Week.classId, +d, +p) });
    },
  },
});
