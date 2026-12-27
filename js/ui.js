/* Small building blocks shared by every page. */

const $ = (selector, root = document) => root.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* dates: always the local day, stored as YYYY-MM-DD */
const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const parseDate = iso => new Date(iso + 'T00:00');
const today = () => isoDate(new Date());
const showDate = iso => iso ? parseDate(iso).toLocaleDateString(Lang.locale, { weekday: 'short', day: 'numeric', month: 'short' }) : '–';
const byDate = key => (a, b) => a[key].localeCompare(b[key]);

const pct = n => n == null ? 'No marks' : n.toFixed(1) + '%';
// A grade as people read it: a percentage, or words in kindergarten.
const gradeText = (g, classId) => g != null && school.usesWords(classId) ? wordMark(g)[1] : pct(g);
const money = n => school.settings.currency + Number(n).toLocaleString('en', { maximumFractionDigits: 2 });
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

const ICONS = {
  moon: 'M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z', sun: 'M12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M5 19l1.7-1.7M17.3 6.7L19 5',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', students: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.500-6 8-6s8 2 8 6',
  teachers: 'M3 5h18v11H3zM8 20l4-4 4 4M7 9h7M7 12h4', courses: 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14',
  grades: 'M6 3h9l4 4v14H6zM9 13l2 2 4-5', attendance: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  timetable: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', homework: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', fees: 'M3 7h18v12H3zM3 11h18M7 15h4', library: 'M5 4h4v16H5zM9 4h4v16H9zM14 5l4-1 3 15-4 1z',
  notices: 'M4 10v4l11 5V5zM15 9c2 0 3 1 3 3s-1 3-3 3M7 15v5h3v-4', reports: 'M4 20h16M7 16v-5M12 16V6M17 16V9',
  how: 'M9 18h6M10 21h4M8 14a6 6 0 118 0l-1 2H9z', settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',
  accounts: 'M8 13a4 4 0 100-8 4 4 0 000 8zM2 20c0-3 2-5 6-5M15 14a3 3 0 100-6 3 3 0 000 6zM17 13.500l4 4M19 15.500l-1.500 1.500', account: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.500-6 8-6s8 2 8 6',
  health: 'M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500c0 3.500-2 6.500-9 11.500zM12 9.500v5M9.500 12h5', out: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9', download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  exams: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5', menu: 'M4 7h16M4 12h16M4 17h16', plus: 'M12 5v14M5 12h14',
  edit: 'M4 20l1-5L16 4l4 4L9 19z', bin: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', close: 'M6 6l12 12M18 6L6 18',
};
const icon = name => `<svg class="icon i-${name}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;

/* flowers: petal count comes from the student's ID, colour from their class */
const CLASS_COLORS = ['#dd6388', '#b58812', '#5590cc', '#d95a2a', '#3f9d7c', '#a273cc'];
const classColor = id => CLASS_COLORS[(school.classes.find(id)?.color ?? 4) % CLASS_COLORS.length];
function flower(seed, color, r) {
  const n = 5 + seed % 4;
  const petals = Array.from({ length: n }, (_, i) =>
    `<ellipse cy="${-r * .58}" rx="${r * (n < 7 ? .36 : .27)}" ry="${r * .44}" transform="rotate(${i * 360 / n})"/>`).join('');
  return `<g fill="${color}">${petals}</g><circle r="${r * .27}" fill="#fff3cf"/><circle r="${r * .12}" fill="#8b1d3b"/>`;
}
const avatar = (s, size = 38) => `<svg class="avatar" width="${size}" height="${size}" viewBox="-20 -20 40 40" aria-hidden="true">${flower(s.id, classColor(s.classId), 17)}</svg>`;
const studentCell = (s, href = studentLink(s)) => {
  const inside = `${avatar(s)}<span><b>${esc(s.name)}</b><small>ID ${s.id}</small></span>`;
  return href ? `<a class="who" href="${href}">${inside}</a>` : `<span class="who">${inside}</span>`;
};

const tag = (text, kind = '') => `<span class="tag ${kind}">${esc(text)}</span>`;
const gradeTag = (g, classId) => g == null ? tag('No marks') : school.usesWords(classId) ? tag(wordMark(g)[1], g < 58 ? 'warn' : 'good') : school.passed(g) ? tag('Passed', 'good') : tag('Failed', 'bad');
// A button only appears for people who are allowed to use it.
const button = (label, act, data = {}, kind = '') => !Me.may(act) ? '' : `<button class="btn ${kind}" data-act="${act}"${attrs(data)}>${label}</button>`;
const iconButton = (name, label, act, data = {}) => !Me.may(act) ? '' : `<button class="icon-btn" data-act="${act}"${attrs(data)} aria-label="${esc(label)}" title="${esc(label)}">${icon(name)}</button>`;
const attrs = data => Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
const header = (title, text = '', actions = '') => `<header class="page-head"><div><h1>${esc(title)}</h1>${text ? `<p>${esc(text)}</p>` : ''}</div><div class="row">${actions}</div></header>`;
const empty = text => `<p class="empty">${esc(text)}</p>`;
const options = (list, selected) => list.map(([v, label]) => `<option value="${esc(v)}"${String(v) === String(selected ?? '') ? ' selected' : ''}>${esc(label)}</option>`).join('');
const picker = (id, label, list, selected) => `<label class="picker" for="${id}"><span>${label}</span><select id="${id}" data-change="${id}">${options(list, selected)}</select></label>`;
const table = (heads, rows, none) => rows.length
  ? `<div class="scroll"><table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  : empty(none);
/* one-colour bars: rows of [label, value, text shown] */
const bars = (rows, max = 100) => `<div class="bars">${rows.map(([label, value, text]) =>
  `<div title="${esc(label)}: ${esc(text)}"><span>${esc(label)}</span><i><b style="width:${max ? value / max * 100 : 0}%"></b></i><em>${esc(text)}</em></div>`).join('')}</div>`;

const classOptions = () => myClasses().map(c => [c.id, c.name]);
const studentOptions = () => school.current.sort((a, b) => a.name.localeCompare(b.name)).map(s => [s.id, `${s.name} (${s.id})`]);
const courseOptions = () => myClasses().flatMap(cls => myCoursesOf(cls.id).map(c => [c.id, `${cls.name}, ${c.name}`]));

/* ---- stage buttons ---- the choice is shared by Home, Classes and Reports */
const Stage = {
  chosen: 'High',
  get list() { return Me.is('teacher') ? STAGES.filter(x => myClasses().some(c => c.stage === x)) : school.stages; },
  get now() { const { list } = this; return list.includes(this.chosen) ? this.chosen : list.at(-1); },
  get classes() { return myClasses().filter(c => c.stage === this.now); },
};
const stagePicker = () => Stage.list.length < 2 ? '' : `<div class="choice stages" role="group" aria-label="Part of the school">${Stage.list.map(s =>
  `<button id="stage-${s}" data-act="stage" data-s="${s}" aria-pressed="${s === Stage.now}">${s}</button>`).join('')}</div>`;

/* ---- forms ---- describe the fields, get back checked values */
function fieldsHTML(fields, values = {}) {
  return fields.map(f => {
    const id = 'f-' + f.key, value = values[f.key] ?? f.value ?? '';
    const more = `id="${id}" name="${f.key}"${f.required ? ' required' : ''}${f.auto ? ` autocomplete="${f.auto}"` : ''}${f.accept ? ` accept="${f.accept}"` : ''}`;
    if (f.type === 'checks') return `<fieldset class="checks"><legend>${esc(f.label)}</legend>${f.options.map(([v, label]) =>
      `<label><input type="checkbox" name="${f.key}" value="${esc(v)}"${(value || []).includes(v) ? ' checked' : ''}>${esc(label)}</label>`).join('')}</fieldset>`;
    const control = f.type === 'select' ? `<select ${more}>${options(f.options, value)}</select>`
      : f.type === 'textarea' ? `<textarea ${more} rows="3">${esc(value)}</textarea>`
      : `<input ${more} type="${f.type || 'text'}" value="${esc(value)}"${['min', 'max', 'step'].map(k => f[k] != null ? ` ${k}="${f[k]}"` : '').join('')}>`;
    return `<div class="field${f.half ? ' half' : ''}"><label for="${id}">${esc(f.label)}</label>${control}${f.hint ? `<small>${esc(f.hint)}</small>` : ''}</div>`;
  }).join('');
}
async function readFields(form, fields) {
  const data = new FormData(form), out = {};
  for (const f of fields) {
    const pick = v => f.options.find(([x]) => String(x) === v)?.[0] ?? null;
    if (f.type === 'checks') out[f.key] = data.getAll(f.key).map(pick);
    else if (f.type === 'select') out[f.key] = pick(data.get(f.key) ?? '');
    else if (f.type === 'number') out[f.key] = data.get(f.key) === '' ? '' : Number(data.get(f.key));
    else if (f.type === 'file') out[f.key] = await readFile(form.elements[f.key].files[0]);
    else if (f.type === 'password') out[f.key] = data.get(f.key);
    else out[f.key] = data.get(f.key).trim();
  }
  return out;
}
// Files are kept with the other records in this browser, which has little room, so they must be small.
const FILE_LIMIT = 300 * 1024;
function readFile(file) {
  if (!file) return null;
  if (file.size > FILE_LIMIT) throw new Error('That file is too big. Choose one smaller than 300 KB.');
  return new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done({ name: file.name, url: reader.result });
    reader.onerror = () => fail(new Error('That file could not be read.'));
    reader.readAsDataURL(file);
  });
}
function openDialog(html) {
  const box = $('#dialog');
  box.innerHTML = html;
  if (!box.open) box.showModal();
  return box;
}
function openForm({ title, fields, values, save = 'Save', onSave }) {
  const box = openDialog(`<form><div class="dialog-head"><h2>${esc(title)}</h2>${iconButton('close', 'Close', 'closeDialog')}</div>
    <div class="fields">${fieldsHTML(fields, values)}</div><p class="error" role="alert"></p>
    <div class="row end"><button type="button" class="btn quiet" data-act="closeDialog">Cancel</button><button class="btn">${esc(save)}</button></div></form>`);
  const form = $('form', box);
  let busy = false;
  form.onsubmit = async e => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    try {
      const values = await readFields(form, fields);
      if (!form.isConnected || !box.open) return;      // closed while a file was being read
      await onSave(values);
      box.close(); App.commit();
    } catch (err) { $('.error', form).textContent = err.message; }
    finally { busy = false; }
  };
}

/* ---- messages, with undo ---- */
let toastTimer;
function toast(text, undo) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(text)}</span>${undo ? '<button>Undo</button>' : ''}`;
  if (undo) $('button', el).onclick = undo;
  el.className = 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.className = '', undo ? 9000 : 3500);
}
function downloadLink(name, url) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  downloadLink(name, url);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
