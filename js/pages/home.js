/* Home: the class garden, today's lessons, and what needs attention. */

function lessonDay() {
  // Position in the school week, or the next school day when it is the weekend.
  const first = school.settings.week === 'sun' ? 0 : 1;
  const i = (new Date().getDay() - first + 7) % 7;
  return i < 5 ? { index: i, isToday: true } : { index: 0, isToday: false };
}
const dayNames = () => (school.settings.week === 'sun' ? ['Sunday'] : []).concat(['Monday', 'Tuesday', 'Wednesday', 'Thursday'], school.settings.week === 'sun' ? [] : ['Friday']);

const Garden = {
  // Every flower is a student. The taller it stands, the higher the average.
  draw() {
    const svg = $('#garden');
    if (!svg) return;
    const groups = [...Stage.classes.map(c => [c.name, school.inClass(c.id)]),
      ['No class', Me.is('principal') && Stage.now === 'Other' ? school.current.filter(s => !school.classes.find(s.classId)) : []]].filter(([, list]) => list.length);
    const total = groups.reduce((n, [, list]) => n + list.length, 0);
    const width = Math.max(svg.parentNode.clientWidth, total * 34 + groups.length * 24 + 44), H = 330, ground = 286, top = 46;
    const y = g => ground - g / 100 * (ground - top);
    const step = (width - 44 - groups.length * 24) / Math.max(total, 1), r = Math.min(24, step * .52);
    const pass = school.settings.passMark;
    const words = Stage.now === 'Kindergarten';
    let x = 44, out = `${words ? '' : `<line x1="0" x2="${width}" y1="${y(pass)}" y2="${y(pass)}" class="pass"/><text x="0" y="${y(pass) - 7}">Pass ${pass}</text>`}
      <path d="M0 ${ground}Q${width / 4} ${ground - 8} ${width / 2} ${ground}T${width} ${ground}V${H}H0Z" class="soil"/>`;
    for (const [name, list] of groups) {
      const from = x;
      for (const s of list) {
        const g = school.average(s), cx = x + step / 2, cy = y(g ?? 6), low = !words && g != null && !school.passed(g), sway = s.id % 2 ? 7 : -7;
        const mid = (ground + cy) / 2;
        out += `<a href="#/students/${s.id}" aria-label="${esc(s.name)}, ${gradeText(g, s.classId)}"><title>${esc(s.name)}: ${gradeText(g, s.classId)}</title>
          <rect x="${cx - step / 2}" y="${top - 30}" width="${step}" height="${ground - top + 30}" fill="transparent"/>
          <path class="stem" d="M${cx} ${ground + 4}Q${cx + sway} ${mid} ${cx} ${cy}"/>
          <path class="leaf" d="M${cx + sway / 2} ${mid}q${sway * 1.6} -12 ${sway * 2.2} -2q${-sway} 7 ${-sway * 2.2} 2z"/>
          <g class="bloom" transform="translate(${cx} ${cy}) rotate(${low ? 35 : 0})"><g>${flower(s.id, classColor(s.classId), low ? r * .8 : r)}</g></g></a>`;
        x += step;
      }
      out += `<text x="${(from + x) / 2}" y="${ground + 28}" text-anchor="middle" class="plot">${esc(name)}</text>`;
      x += 24;
    }
    svg.setAttribute('viewBox', `0 0 ${width} ${H}`);
    svg.style.width = width + 'px';
    svg.innerHTML = out;
  },
};
addEventListener('resize', () => Garden.draw());

/* pieces shared by everyone's Home */
const hello = () => { const hour = new Date().getHours(); return `${hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}, ${school.accountName(Me.account)}`; };
const agenda = (slots, none) => slots.length ? `<ul class="agenda">${slots.map(([time, l]) => `<li><time>${esc(time)}</time><div>${l.map(x => { const c = school.courses.find(x.courseId);
  return `<p><b>${esc(c.name)}</b><small>${esc(school.className(c.classId))}${c.room ? ', ' + esc(c.room) : ''}</small></p>`; }).join('')}</div></li>`).join('')}</ul>` : empty(none);
function newsPanels() {
  const soon = upcoming().slice(0, 5);
  return school.notices.all.filter(n => n.pinned).map(n => `<section class="panel note"><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p></section>`).join('') +
    `<section class="panel"><h2>Coming up</h2>${soon.length ? `<ul class="list">${soon.map(e => `<li><span><b>${esc(e.title)}</b><small>${esc(e.type)}</small></span><time>${showDate(e.date)}</time></li>`).join('')}</ul>` : empty('Nothing planned.')}</section>`;
}
// The top of Home for everyone who does not have a garden: a greeting, three numbers and one main list.
const simpleHome = ({ text, art, figures, page, open, title, list }) => `<section class="hero"><div class="hero-head"><div><h1>${esc(hello())}</h1><p>${text}</p></div>${page ? `<a class="btn light" href="#/${page}">${open}</a>` : ''}</div>
    <div class="hero-art">${art}</div><dl class="figures">${figures.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></section>
  <div class="grid two"><section class="panel"><h2>${title}</h2>${list}</section><div class="stack-col">${newsPanels()}</div></div>`;
const homeList = (rows, none) => rows.length ? `<ul class="list">${rows.slice(0, 7).join('')}</ul>` : empty(none);

/* The principal and teachers get the garden below. Everyone else gets their own work. */
const RoleHome = {
  accountant() {
    const fees = school.fees.all, late = fees.filter(f => f.left && f.due < today()).sort(byDate('due')), sum = (list, key) => money(list.reduce((n, f) => n + f[key], 0));
    return simpleHome({ text: 'Here is how the school fees are going.', art: bouquet([4, 6, 2, 7, 3, 5, 1]), page: 'fees', open: 'Open Fees',
      figures: [['Received', sum(fees, 'paid')], ['Still owed', sum(fees, 'left')], ['Overdue', sum(late, 'left')]],
      title: 'Overdue fees', list: homeList(late.map(f => `<li>${studentCell(school.students.find(f.studentId))}<b>${money(f.left)}</b></li>`), 'Nothing is overdue.') });
  },
  doctor() {
    const visits = school.visits.all.sort((a, b) => b.date.localeCompare(a.date)), month = today().slice(0, 7);
    return simpleHome({ text: 'Here is how the students are feeling.', art: bouquet([3, 7, 1, 5, 2, 6, 4]), page: 'health', open: 'Open Health',
      figures: [['Students', school.current.length], ['Visits this month', visits.filter(v => v.date.startsWith(month)).length], ['With allergies', school.current.filter(s => school.health[s.id]?.allergies).length]],
      title: 'Latest visits', list: homeList(visits.map(v => `<li>${studentCell(school.students.find(v.studentId))}<span><b>${esc(v.reason)}</b><small>${showDate(v.date)}</small></span></li>`), 'No visits yet.') });
  },
  librarian() {
    const loans = school.books.all.flatMap(b => b.loans.map(l => ({ ...l, title: b.title }))).sort(byDate('due'));
    return simpleHome({ text: 'Here is what everyone is reading.', art: bouquet([6, 1, 5, 3, 7, 2, 4]), page: 'library', open: 'Open Library',
      figures: [['Books', school.books.all.reduce((n, b) => n + b.copies, 0)], ['Borrowed', loans.length], ['Late', loans.filter(l => l.due < today()).length]],
      title: 'Coming back next', list: homeList(loans.map(l => `<li>${studentCell(school.students.find(l.studentId))}<span><b>${esc(l.title)}</b><small>Due ${showDate(l.due)}</small></span></li>`), 'No books borrowed.') });
  },
  student() {
    const s = school.students.find(Me.personId), g = school.average(s), a = school.attendanceRate(s.id), { index, isToday } = lessonDay(), courses = myCourses();
    const lessons = school.lessons.all.filter(l => l.day === index && courses.some(c => c.id === l.courseId));
    const slots = school.settings.periods.map((time, p) => [time, lessons.filter(l => l.period === p)]).filter(([, l]) => l.length);
    return simpleHome({ text: 'This flower is yours. It is the same one your teachers see.', art: `<svg class="bouquet" viewBox="-60 -60 120 200" aria-hidden="true"><path class="stem" d="M0 140Q14 60 0 0"/><path class="leaf" d="M6 70q26 -20 38 -4q-14 14 -38 4z"/>${flower(s.id, classColor(s.classId), 52)}</svg>`, page: 'homework', open: 'My homework',
      figures: [[school.usesWords(s.classId) ? 'Progress' : 'Average', g == null ? '–' : gradeText(g, s.classId)], ['Attendance', a == null ? '–' : Math.round(a) + '%'], ['Fees owed', money(school.fees.all.filter(f => f.studentId === s.id).reduce((n, f) => n + f.left, 0))]],
      title: isToday ? "Today's lessons" : `Next up: ${dayNames()[index]}`, list: agenda(slots, 'No lessons planned.') });
  },
};

App.addPage({
  id: 'home', title: 'Home', group: '',
  render() {
    if (RoleHome[Me.role]) return RoleHome[Me.role]();
    const { settings } = school, list = myStudents(), graded = list.filter(s => !school.usesWords(s.classId)), teacher = Me.is('teacher');
    const averages = graded.map(s => school.average(s)).filter(g => g != null);
    const best = school.ranked(graded)[0], bestGrade = best && school.average(best);
    const below = averages.filter(g => !school.passed(g)).length;
    const { index, isToday } = lessonDay();
    const lessons = school.lessons.all.filter(l => { const c = school.courses.find(l.courseId); return l.day === index && (teacher ? c.teacherId === Me.personId : Stage.classes.some(x => x.id === c.classId)); }).sort((a, b) => a.period - b.period);
    const slots = settings.periods.map((time, p) => [time, lessons.filter(l => l.period === p)]).filter(([, l]) => l.length);
    const worry = list.map(s => {
      const g = school.average(s), a = school.attendanceRate(s.id), why = [];
      if (school.usesWords(s.classId)) { if (g != null && g < 58) why.push('needs practice'); }
      else if (g != null && !school.passed(g)) why.push(`average ${pct(g)}`);
      if (a != null && a < 80) why.push(`attendance ${Math.round(a)}%`);
      return [s, why];
    }).filter(([, why]) => why.length).slice(0, 5);
    const late = teacher ? [] : school.fees.all.filter(f => f.left && f.due < today());

    return `<section class="hero">
      <div class="hero-head"><div><h1>${esc(hello())}</h1><p>Each flower is a student. The taller it stands, the ${Stage.now === 'Kindergarten' ? 'better they are doing' : 'higher their average'}.</p></div>
        ${button(icon('plus') + 'Add student', 'addStudent', {}, 'light')}</div>
      ${list.length ? stagePicker() : ''}
      <div class="scroll garden-box">${list.length ? '<svg id="garden" height="330"></svg>' : empty(teacher ? 'You have no classes yet.' : 'Your garden is empty. Add a student to plant the first flower.')}</div>
      <dl class="figures">
        <div><dt>Students</dt><dd>${list.length}</dd></div>
        <div><dt>${teacher ? 'Average' : 'School average'}</dt><dd>${averages.length ? pct(mean(averages)) : '–'}</dd></div>
        <div><dt>Highest average</dt><dd>${bestGrade != null ? `${pct(bestGrade)} <small>${esc(best.name)}</small>` : '–'}</dd></div>
        <div><dt>Below the pass mark</dt><dd>${below}</dd></div>
      </dl></section>
    <div class="grid two">
      <section class="panel"><h2>${isToday ? "Today's lessons" : `Next up: ${dayNames()[index]}`}${!teacher && school.stages.length > 1 ? ` <small>${Stage.now}</small>` : ''}</h2>
        ${agenda(slots, teacher ? 'No lessons planned.' : 'No lessons planned. Add some in Timetable.')}</section>
      <div class="stack-col">
        ${newsPanels()}
        <section class="panel"><h2>Needs a hand</h2>${worry.length || late.length ? `<ul class="list">${worry.map(([s, why]) => `<li>${studentCell(s)}<small>${why.join(', ')}</small></li>`).join('')}
          ${late.length ? `<li><a href="#/fees">${count(late.length, 'overdue fee')}</a><b>${money(late.reduce((n, f) => n + f.left, 0))}</b></li>` : ''}</ul>` : empty('Everyone is doing well.')}</section>
      </div></div>`;
  },
  ready() { Garden.draw(); },
});
