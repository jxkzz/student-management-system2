/* Accounts: who is signed in, and what each role may open or change.
   This is a demo sign-in. All records sit in this one browser, so it decides what
   people see but it cannot protect real private information. That needs a server. */

const ROLES = { principal: 'Principal', teacher: 'Teacher', accountant: 'Accountant', doctor: 'Doctor', librarian: 'Librarian', student: 'Student' };
const FIRST_PASSWORD = 'flower123';       // every new account starts with this one

/* The rules. The principal can open and change everything, so is not listed.
   see: who can open the page. edit: who can also change things on it. */
const EVERYONE = Object.keys(ROLES);
const ACCESS = {
  home: { see: EVERYONE },
  students: { see: ['teacher', 'student'] },
  teachers: {}, courses: {}, reports: {}, accounts: {}, settings: {},
  grades: { see: ['teacher'], edit: ['teacher'] },
  attendance: { see: ['teacher'], edit: ['teacher'] },
  timetable: { see: ['teacher', 'student'] },
  homework: { see: ['teacher', 'student'], edit: ['teacher'] },
  exams: { see: ['teacher', 'student'], edit: ['teacher'] },
  calendar: { see: EVERYONE },
  fees: { see: ['accountant', 'student'], edit: ['accountant'] },
  library: { see: ['librarian', 'teacher', 'student'], edit: ['librarian'] },
  health: { see: ['doctor', 'student'], edit: ['doctor'] },
  notices: { see: EVERYONE },
  how: { see: EVERYONE },
  account: { see: EVERYONE, edit: EVERYONE },
};
// Buttons that only look at things, so anyone who can open the page may press them.
const LOOK_ONLY = new Set(['findStudent', 'studentClass', 'studentSort', 'reportCard', 'weekClass', 'month', 'feeShow',
  'getHomework', 'healthClass', 'testClass', 'testShow', 'demoMode', 'demoQuery', 'demoShuffle', 'demoStep', 'demoPlay']);

const Me = {
  KEY: 'sms.signedIn',
  id: null,
  start() { try { this.id = Number(sessionStorage.getItem(this.KEY)) || null; } catch { /* stays signed out */ } },
  get account() { return school.accounts.find(this.id); },
  get role() { return this.account?.role; },
  get personId() { return this.account?.personId ?? null; },
  is(role) { return this.role === role; },
  sees(pageId) { return this.is('principal') || !!ACCESS[pageId]?.see?.includes(this.role); },
  edits(pageId) { return this.is('principal') || !!ACCESS[pageId]?.edit?.includes(this.role); },
  may(action) { const page = ActionPage[action]; return !page || (LOOK_ONLY.has(action) ? this.sees(page) : this.edits(page)); },
  signIn(account) {
    this.id = account.id;
    try { sessionStorage.setItem(this.KEY, account.id); } catch { /* lasts until the page closes */ }
    this.freshStart();
  },
  signOut() {
    this.id = null;
    try { sessionStorage.removeItem(this.KEY); } catch { /* nothing was kept */ }
    this.freshStart();
  },
  // The next person must not find the last person's filters or half-open page.
  freshStart() {
    Object.assign(StudentList, { query: '', classId: '' });
    Roll.classId = Week.classId = null; FeeList.show = ''; HealthList.classId = ''; Object.assign(TestList, { classId: '', show: 'next' });
    $('#search').value = ''; $('#results').hidden = true; $('#dialog').close(); $('#toast').className = '';
    App.page?.leave?.(); App.page = null;
    history.replaceState(null, '', '#/home');
    App.render();
  },
};

/* ---- the part of the school that belongs to whoever is signed in ---- */
const myCourses = () => {
  if (Me.is('principal')) return school.courses.all;
  if (Me.is('teacher')) return school.courses.all.filter(c => c.teacherId === Me.personId);
  if (Me.is('student')) return school.coursesOf(school.students.find(Me.personId).classId);
  return [];
};
const myCoursesOf = classId => myCourses().filter(c => c.classId === classId);
const myClasses = () => Me.is('teacher') || Me.is('student') ? school.classList.filter(c => myCoursesOf(c.id).length) : school.classList;
const myStudents = () => {
  if (Me.is('student')) return [school.students.find(Me.personId)];
  if (Me.is('teacher')) { const ids = myClasses().map(c => c.id); return school.current.filter(s => ids.includes(s.classId)); }
  return school.current;
};
// Where a student's name leads, or nowhere when this role has no page about them.
const studentLink = s => Me.is('doctor') ? `#/health/${s.id}`
  : Me.is('principal') || ((Me.is('teacher') || Me.is('student')) && myStudents().some(x => x.id === s.id)) ? `#/students/${s.id}` : null;

/* ---- passwords ---- only a scrambled copy is kept, never the password itself */
async function scramble(password, salt) {
  if (!globalThis.crypto?.subtle) throw new Error('This browser cannot change passwords here. Open the website online and try again.');
  const text = new TextEncoder(), key = await crypto.subtle.importKey('raw', text.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text.encode(salt), iterations: 200000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const passwordFits = async (account, password) => account.hash ? await scramble(password, account.salt) === account.hash : password === FIRST_PASSWORD;
async function newPassword(password) {
  if (password.length < 8) throw new Error('Use at least 8 characters.');
  const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
  return { salt, hash: await scramble(password, salt) };
}

/* ---- the sign-in page ---- */
const languagePicker = id => `<label class="picker" for="${id}"><span>Language</span><select id="${id}" data-change="language">${options(Object.entries(Lang.names), Lang.now)}</select></label>`;
const bouquet = (seeds, height = 210) => `<svg class="bouquet" viewBox="0 0 ${seeds.length * 62} ${height}" aria-hidden="true">${seeds.map((seed, i) => {
  const x = 31 + i * 62, y = 34 + seed * 37 % (height - 110), bend = i % 2 ? 9 : -9;
  return `<path class="stem" d="M${x} ${height}Q${x + bend} ${(height + y) / 2} ${x} ${y}"/><g transform="translate(${x} ${y})">${flower(seed, CLASS_COLORS[i % CLASS_COLORS.length], 25)}</g>`; }).join('')}</svg>`;
// The demo buttons prefer a teacher and a student who have homework to look at.
function demoAccount(role) {
  const list = school.accounts.all.filter(a => a.role === role && !a.hash), courses = school.homework.all.map(h => school.courses.find(h.courseId));
  return list.find(a => courses.some(c => role === 'teacher' ? c.teacherId === a.personId : role === 'student' && c.classId === school.students.find(a.personId).classId)) || list[0];
}
function gatePage() {
  const demo = EVERYONE.map(demoAccount).filter(Boolean);
  return `<section class="gate-art"><h1>${esc(school.settings.schoolName)}</h1><p>One place for the whole school. Everyone signs in and sees their own part.</p>${bouquet([5, 2, 7, 3, 6])}</section>
  <section class="gate-form"><h2>Sign in</h2>
    <form id="sign-in"><div class="fields">${fieldsHTML([{ key: 'username', label: 'Username', required: true, auto: 'username' }, { key: 'password', label: 'Password', type: 'password', required: true, auto: 'current-password' }])}</div>
      <p class="error" role="alert"></p><button class="btn">Sign in</button></form>
    ${demo.length ? `<h2>Just looking? Try it as</h2><div class="row">${demo.map(a => `<button class="btn quiet" data-act="tryAs" data-id="${a.id}">${ROLES[a.role]}</button>`).join('')}</div>
      <p><small>${`This is a demo school with made-up people. A new account's password is ${FIRST_PASSWORD}.`}</small></p>` : ''}
    ${languagePicker('gate-language')}</section>`;
}
function readyGate() {
  $('#sign-in').onsubmit = async e => {
    e.preventDefault();
    const form = e.target, name = form.username.value.trim().toLowerCase(), account = school.accounts.all.find(a => a.username === name);
    try {
      if (!account || !await passwordFits(account, form.password.value)) throw new Error('That username or password is not right.');
      Me.signIn(account);
    } catch (err) { $('.error', form).textContent = err.message; }
  };
}

Object.assign(Actions, {
  tryAs({ id }) { const a = school.accounts.find(+id); if (a && !a.hash) Me.signIn(a); },
  signOut: () => Me.signOut(),
  language: (_, el) => Lang.choose(el.value),
});
