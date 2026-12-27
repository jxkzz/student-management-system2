const Month = { offset: 0 };
const eventFields = [{ key: 'title', label: 'Title', required: true }, { key: 'type', label: 'Type', type: 'select', options: ['Exam', 'Event', 'Meeting', 'Holiday'].map(x => [x, x]), half: true }, { key: 'date', label: 'Date', type: 'date', required: true, half: true }];
// The principal sees how many there are each day, because the whole school's exams would fill the page.
function plannedTests() {
  if (!Me.is('principal')) return myTests().map(x => ({ title: `${testCourse(x).name}: ${x.title}`, type: x.kind, date: x.date }));
  const days = {};
  for (const x of school.tests.all) (days[`${x.date} ${x.kind}`] ||= { type: x.kind, date: x.date, n: 0 }).n++;
  return Object.values(days).map(d => ({ ...d, title: `${TEST_KINDS[d.type]}: ${d.n}` }));
}
const calendarItems = () => [...plannedTests(), ...school.events.all.map(e => ({ ...e, own: true })), ...school.homework.all.filter(h => myCourses().some(c => c.id === h.courseId)).map(h => ({ title: h.title, type: 'Homework due', date: h.due }))].sort(byDate('date'));
const upcoming = () => calendarItems().filter(e => e.date >= today());
App.addPage({
  id: 'calendar', title: 'Calendar', group: 'School day',
  render() {
    const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + Month.offset, 1), startDay = school.settings.week === 'sun' ? 0 : 1;
    const lead = (first.getDay() - startDay + 7) % 7, length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const items = calendarItems(), prefix = isoDate(first).slice(0, 7), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const cells = Array.from({ length: Math.ceil((lead + length) / 7) * 7 }, (_, i) => {
      if (i < lead || i >= lead + length) return '<div></div>';
      const date = isoDate(addDays(first, i - lead)), list = items.filter(e => e.date === date);
      const inside = `<b>${i - lead + 1}</b>${list.slice(0, 3).map(e => `<span class="ev ${e.type === 'Exam' ? 'exam' : ''}">${esc(e.title)}</span>`).join('')}`, look = `day${date === today() ? ' now' : ''}`;
      return Me.may('addEvent') ? `<button data-act="addEvent" data-date="${date}" class="${look}" aria-label="Add to ${showDate(date)}">${inside}</button>` : `<div class="${look}">${inside}</div>`;
    });
    const month = items.filter(e => e.date.startsWith(prefix));
    return header(first.toLocaleDateString(Lang.locale, { month: 'long', year: 'numeric' }), Me.may('addEvent') ? 'Choose a day to add an exam, event, meeting or holiday.' : '',
      iconButton('left', 'Previous month', 'month', { by: -1 }) + button('Today', 'month', { by: 0 }, 'quiet') + iconButton('right', 'Next month', 'month', { by: 1 }) + button(icon('plus') + 'Add', 'addEvent', { date: today() })) +
      `<section class="panel"><div class="month">${Array.from({ length: 7 }, (_, i) => `<i>${names[(i + startDay) % 7]}</i>`).join('')}${cells.join('')}</div></section>
      <section class="panel"><h2>This month</h2>${month.length ? `<ul class="list">${month.map(e => `<li><span><b>${esc(e.title)}</b><small>${esc(e.type)}</small></span><div class="row"><time>${showDate(e.date)}</time>${e.own ? iconButton('edit', `Edit ${e.title}`, 'editEvent', { id: e.id }) + iconButton('bin', `Delete ${e.title}`, 'deleteEvent', { id: e.id }) : ''}</div></li>`).join('')}</ul>` : empty('Nothing planned this month.')}</section>`;
  },
  actions: {
    month({ by }) { Month.offset = +by ? Month.offset + +by : 0; App.render(); },
    addEvent: ({ date }) => openForm({ title: 'Add to calendar', save: 'Add', fields: eventFields, values: { date }, onSave: v => school.events.add(v) }),
    editEvent({ id }) { const e = school.events.find(+id); openForm({ title: 'Edit', fields: eventFields, values: e, onSave: v => school.events.update(e.id, v) }); },
    deleteEvent({ id }) { App.undoable('Removed from the calendar.', () => school.events.remove(+id)); },
  },
});
