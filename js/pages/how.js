/* The two algorithms from the original project, shown step by step on the school's students. */
// Other people's grades are private, so everyone but the principal and teachers sorts flowers instead.
const DEMO_FLOWERS = ['Rose', 'Tulip', 'Lily', 'Daisy', 'Iris', 'Jasmine', 'Violet', 'Poppy'];
const Demo = { list: [], steps: [], at: 0, timer: null, mode: 'sort', query: '' };

function sortSteps(list) {
  const a = [...list], steps = [{ list: [...a], look: [], done: 0, text: 'Not sorted yet. Press Play.' }];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - i - 1; j++) {
      const [l, r] = [a[j], a[j + 1]], swap = l.grade < r.grade;
      if (swap) { [a[j], a[j + 1]] = [r, l]; swapped = true; }
      steps.push({ list: [...a], look: [l.id, r.id], done: i, text: `${l.name} ${l.grade}, ${r.name} ${r.grade}: ${swap ? 'swapped.' : 'already in order.'}` });
    }
    if (!swapped) break;
  }
  steps.push({ list: [...a], look: [], done: a.length, text: 'Sorted from highest to lowest.' });
  return steps;
}
function searchSteps(list, query) {
  const steps = [{ list, look: [], done: 0, text: 'Type a name or ID, then press Play.' }], q = query.trim().toLowerCase();
  if (!q) return steps;
  for (const [i, s] of list.entries()) {
    const hit = s.name.toLowerCase().includes(q) || String(s.id).includes(q);
    steps.push({ list, look: [s.id], done: 0, hit, text: hit ? `Found ${s.name} after ${count(i + 1, 'check')}.` : `${s.name}? No, next.` });
    if (hit) return steps;
  }
  return [...steps, { list, look: [], done: 0, text: `Checked all ${list.length}. Not found.` }];
}
const demoReset = () => { clearInterval(Demo.timer); Demo.timer = null; Demo.at = 0; Demo.steps = Demo.mode === 'sort' ? sortSteps(Demo.list) : searchSteps(Demo.list, Demo.query); demoDraw(); };
function demoDraw() {
  const s = Demo.steps[Demo.at];
  if (!s || !$('#demo')) return;
  $('#demo').innerHTML = s.list.map((x, i) => `<div class="${s.look.includes(x.id) ? (s.hit ? 'hit' : 'look') : ''}${i >= s.list.length - s.done ? ' done' : ''}"><em>${x.grade}</em><i style="height:${x.grade * 1.8}px"></i><span>${esc(x.name.split(' ')[0])}</span><small>${x.id}</small></div>`).join('');
  $('#demo-text').textContent = s.text;
  $('#demo-play').textContent = Demo.timer ? 'Pause' : 'Play';
}
App.addPage({
  id: 'how', title: 'How it works', group: 'More',
  render: () => header('How it works', 'The system finds and ranks students with the two algorithms from our OOP project. Watch them run.') + `<section class="panel">
    <div class="choice" role="group" aria-label="Algorithm"><button id="d-sort" data-act="demoMode" data-m="sort" aria-pressed="${Demo.mode === 'sort'}">Bubble sort</button><button id="d-search" data-act="demoMode" data-m="search" aria-pressed="${Demo.mode === 'search'}">Linear search</button></div>
    <p class="lead">${Demo.mode === 'sort' ? 'Compare two neighbours. If the left grade is lower, swap them. Repeat until nothing moves.' : 'Start at the first student and check each one until you find who you want.'}</p>
    ${Demo.mode === 'search' ? `<label class="picker" for="demo-q"><span>Name or ID</span><input id="demo-q" value="${esc(Demo.query)}" data-input="demoQuery"></label>` : ''}
    <div class="scroll"><div id="demo"></div></div><p id="demo-text"></p>
    <div class="row"><button class="btn" id="demo-play" data-act="demoPlay">Play</button>${button('One step', 'demoStep', {}, 'quiet')}${button('Shuffle', 'demoShuffle', {}, 'quiet')}</div></section>
    <section class="panel"><h2>The classes behind it</h2><dl class="facts wide"><div><dt>Person</dt><dd>Keeps the name and ID private and checks every change. This is encapsulation.</dd></div><div><dt>Student and Teacher</dt><dd>Extend Person, then add their own details. This is inheritance.</dd></div><div><dt>GraduatedStudent</dt><dd>Extends Student and adds a graduation year.</dd></div><div><dt>StudentManager</dt><dd>Holds the list of students and does the searching and sorting. This is association.</dd></div><div><dt>Account</dt><dd>Links a username to a person and a role. The role decides which pages open.</dd></div></dl></section>`,
  ready() { this.actions.demoShuffle(); },
  leave() { clearInterval(Demo.timer); Demo.timer = null; },
  actions: {
    demoMode({ m }) { Demo.mode = m; App.render(); },
    demoQuery(_, el) { Demo.query = el.value; demoReset(); },
    demoShuffle() {
      Demo.list = (Me.sees('grades') ? myStudents().filter(s => !school.usesWords(s.classId)).map(s => ({ id: s.id, name: s.name, grade: Math.round(school.average(s) ?? -1) })) : DEMO_FLOWERS.map((name, i) => ({ id: i + 1, name, grade: 40 + (i * 23 + 11) % 60 }))).filter(s => s.grade >= 0).sort(() => Math.random() - .5).slice(0, 8);
      demoReset();
      if (Demo.list.length < 2) $('#demo-text').textContent = 'Add at least two students with grades to try this.';
    },
    demoStep() { if (Demo.at < Demo.steps.length - 1) Demo.at++; else { clearInterval(Demo.timer); Demo.timer = null; } demoDraw(); },
    demoPlay() {
      if (Demo.timer) { clearInterval(Demo.timer); Demo.timer = null; return demoDraw(); }
      if (Demo.at >= Demo.steps.length - 1) Demo.at = 0;
      Demo.timer = setInterval(() => Actions.demoStep(), 700);
      Actions.demoStep();
    },
  },
});
