/* Starts everything: the menu, moving between pages, clicks, and saving.
   To add a page, copy a file in js/pages, change it, and add one <script> line in index.html. */

let school;
const Actions = {};                    // what buttons and inputs do, by name
const ActionPage = {};                 // which page each one belongs to, to check who may use it

const App = {
  pages: [],
  page: null,
  addPage(page) { this.pages.push(page); Object.assign(Actions, page.actions); for (const name in page.actions) ActionPage[name] = page.id; },
  title: page => page.id === 'students' && Me.is('student') ? 'My profile' : page.title,

  render() {
    document.body.classList.toggle('signed-out', !Me.account);
    this.showLook();
    if (!Me.account) { $('#view').innerHTML = $('#menu').innerHTML = ''; $('#dialog').close(); $('#gate').innerHTML = gatePage(); document.title = t(school.settings.schoolName); return readyGate(); }
    $('#gate').innerHTML = '';
    const [id, param] = location.hash.replace(/^#\/?/, '').split('/');
    const page = this.pages.find(p => p.id === id) || this.pages[0];
    const moved = this.page !== page || this.param !== param;
    if (moved) this.page?.leave?.();
    const focus = document.activeElement?.id;
    this.page = page; this.param = param;
    const allowed = Me.sees(page.id);
    $('#view').innerHTML = allowed ? page.render(param) : header('This page is not part of your account', '', '<a class="btn" href="#/home">Back to Home</a>');
    if (allowed) page.ready?.(param);
    const { schoolName } = school.settings;
    document.title = `${t(this.title(page))} · ${schoolName}`;
    $('#me').innerHTML = `${icon('account')}<span><b translate="no">${esc(school.accountName(Me.account))}</b><small>${ROLES[Me.role]}</small></span>`;
    $('#school-name').textContent = schoolName;
    const label = Me.is('principal') ? 'Search students, teachers, courses' : 'Search';
    $('#search').placeholder = t(label);
    const mine = this.pages.filter(p => Me.sees(p.id));
    $('#menu').innerHTML = [...new Set(mine.map(p => p.group))].map(g => `${g ? `<h2>${g}</h2>` : ''}${mine.filter(p => p.group === g)
      .map(p => `<a href="#/${p.id}"${p === page ? ' aria-current="page"' : ''}>${icon(p.id)}${this.title(p)}</a>`).join('')}`).join('');
    if (moved) { scrollTo(0, 0); document.body.classList.remove('menu-open'); }
    else if (focus && !$('#dialog').open) document.getElementById(focus)?.focus();
  },

  isDark() {
    const { look } = school.settings;
    return look === 'dark' || (look === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  },
  showLook() {
    const { look } = school.settings, root = document.documentElement, next = this.isDark() ? 'light' : 'dark';
    if (look === 'auto') delete root.dataset.theme; else root.dataset.theme = look;
    const label = `Switch to ${next} mode`;
    $('#look').innerHTML = icon(next === 'dark' ? 'moon' : 'sun');
    $('#look').title = label; $('#look').setAttribute('aria-label', label);
  },

  // Save what changed, then redraw.
  save() {
    if ($('#toast button')) $('#toast').className = '';   // an older Undo would also undo this change
    try { school.save(); return true; }
    catch {
      // Go back to what is really saved, so one file that is too big does not block every later change.
      try { school = School.load() || school; } catch { /* keep what is on screen */ }
      toast('Could not save: this browser is blocking or out of storage. Download a backup from Settings.'); return false;
    }
  },
  commit(message) { if (this.save() && message) toast(message); this.render(); },

  // For deletions: keeps a copy so one click brings everything back.
  undoable(message, change) {
    const before = JSON.stringify(school);
    change();
    const ok = this.save();
    this.render();
    if (ok) toast(message, () => { school = new School(JSON.parse(before)); this.commit('Restored.'); });
  },

  start() {
    let problem = false;
    try { school = School.load(); }
    catch {
      // Keep the unreadable copy safe instead of writing over it.
      localStorage.setItem(School.KEY + '.damaged', localStorage.getItem(School.KEY)); problem = true;
    }
    if (!school) { school = firstSchool(); this.save(); }
    Lang.start(); Me.start();
    this.render();
    if (problem) toast('Saved data could not be read, so sample data was loaded. A copy of the old data was kept.');
  },
};

Object.assign(Actions, {
  closeDialog: () => $('#dialog').close(),
  menu: () => document.body.classList.toggle('menu-open'),
  stage({ s }) { Stage.chosen = s; App.render(); },
  look() {
    // Only the colours change, so anything half typed on the page stays.
    school.settings.look = App.isDark() ? 'light' : 'dark';
    App.save(); App.showLook();
    if ($('#settings')) $('#f-look').value = school.settings.look;
  },
  print: () => window.print(),
  globalSearch(_, el) {
    const q = el.value.trim().toLowerCase(), box = $('#results');
    box.hidden = !q;
    if (!q) return;
    const row = (href, name, kind) => `<a href="${href}"><b>${esc(name)}</b><small>${esc(kind)}</small></a>`;
    const hits = [
      ...(Me.is('student') ? [] : school.students.search(q, Me.is('principal') ? school.students.all : myStudents())).filter(studentLink).map(s => row(studentLink(s), s.name, `Student, ID ${s.id}`)),
      ...(Me.sees('teachers') ? school.teachers.all : []).filter(t => t.name.toLowerCase().includes(q)).map(t => row('#/teachers', t.name, 'Teacher')),
      ...(Me.sees('grades') ? myCourses() : []).filter(c => c.name.toLowerCase().includes(q)).map(c => row(`#/grades/${c.id}`, c.name, `Course, ${school.className(c.classId)}`)),
      ...findPages(q).map(p => row(`#/${p.id}`, App.title(p), 'Page')),
    ].slice(0, 8);
    box.innerHTML = hits.join('') || '<p>Nothing found.</p>';
  },
});
const findPages = q => App.pages.filter(p => Me.sees(p.id) && `${App.title(p)} ${t(App.title(p))}`.toLowerCase().includes(q));

for (const [event, key] of [['click', 'act'], ['change', 'change'], ['input', 'input']]) {
  document.addEventListener(event, e => {
    const el = e.target.closest?.(`[data-${key}]`);
    if (el && Me.may(el.dataset[key])) Actions[el.dataset[key]]?.(el.dataset, el);
  });
}
document.addEventListener('click', e => {
  if (!e.target.closest('.search') || e.target.closest('#results a')) $('#results').hidden = true;
  if (e.target.matches('.shade')) document.body.classList.remove('menu-open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#results').hidden = true; document.body.classList.remove('menu-open'); }
  if (e.key === '/' && Me.account && !e.target.matches('input,textarea,select')) { e.preventDefault(); $('#search').focus(); }
});
$('#search').addEventListener('keydown', e => { if (e.key === 'Enter') $('#results a')?.click(); });
addEventListener('hashchange', () => { $('#dialog').close(); App.render(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => App.showLook());
// Another tab changed the data: pick it up rather than overwrite it.
addEventListener('storage', e => { if (e.key === School.KEY && e.newValue) { school = School.load(); if (!$('#dialog').open) App.render(); } });
