const Roll = { date: today(), classId: null };
App.addPage({
  id: 'attendance', title: 'Attendance', group: 'School day',
  render() {
    if (!myClasses().some(c => c.id === Roll.classId)) Roll.classId = myClasses()[0]?.id ?? null;
    const list = school.inClass(Roll.classId).sort((a, b) => a.name.localeCompare(b.name)), day = school.attendance[Roll.date] || {};
    const tally = v => list.filter(s => day[s.id] === v).length;
    if (!Roll.classId) return header('Attendance') + empty(Me.is('teacher') ? 'You have no classes yet.' : 'Add a class first, in Classes and courses.');
    return header('Attendance', `${tally('P')} here, ${tally('L')} late, ${tally('A')} away, ${list.filter(s => !day[s.id]).length} not marked`, button('Mark the rest as here', 'allHere')) +
      `<div class="filters">${picker('rollClass', 'Class', classOptions(), Roll.classId)}<label class="picker" for="roll-date"><span>Date</span><input id="roll-date" type="date" max="${today()}" value="${Roll.date}" data-change="rollDate"></label></div>
      <section class="panel">${list.length ? `<ul class="list roll">${list.map(s => `<li>${studentCell(s)}<div class="choice" role="group" aria-label="${esc(s.name)}">${[['P', 'Here'], ['L', 'Late'], ['A', 'Away']].map(([v, label]) =>
        `<button id="r-${s.id}-${v}" class="day-${v}" data-act="roll" data-id="${s.id}" data-v="${v}" aria-pressed="${day[s.id] === v}">${label}</button>`).join('')}</div></li>`).join('')}</ul>` : empty('No students in this class yet.')}</section>`;
  },
  actions: {
    rollClass(_, el) { Roll.classId = +el.value; App.render(); },
    rollDate(_, el) { if (el.value && el.value <= today()) Roll.date = el.value; App.render(); },
    roll({ id, v }) {
      const day = school.attendance[Roll.date] ||= {};
      if (day[id] === v) delete day[id]; else day[id] = v;   // press again to clear
      App.commit();
    },
    allHere() {
      const day = school.attendance[Roll.date] ||= {};
      for (const s of school.inClass(Roll.classId)) day[s.id] ||= 'P';
      App.commit('Everyone else marked as here.');
    },
  },
});
