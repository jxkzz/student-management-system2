const settingFields = [
  { key: 'schoolName', label: 'School name', required: true, },
  { key: 'passMark', label: 'Pass mark', type: 'number', min: 1, max: 100, required: true, half: true }, { key: 'currency', label: 'Currency sign', half: true },
  { key: 'week', label: 'School week', type: 'select', options: [['mon', 'Monday to Friday'], ['sun', 'Sunday to Thursday']], half: true },
  { key: 'look', label: 'Colours', type: 'select', options: [['auto', 'Match my computer'], ['light', 'Light (blush)'], ['dark', 'Dark (midnight rose)']], half: true },
  { key: 'periods', label: 'Lesson start times', required: true, hint: 'Separate them with commas.' },
];
App.addPage({
  id: 'settings', title: 'Settings', group: 'More',
  render: () => header('Settings') + `<section class="panel"><form id="settings"><div class="fields">${fieldsHTML(settingFields, { ...school.settings, periods: school.settings.periods.join(', ') })}</div><p class="error" role="alert"></p><button class="btn">Save settings</button></form></section>
    <section class="panel"><h2>Your data</h2><p class="lead">Everything is stored in this browser on this computer. The sign-in decides what each person sees, but it cannot protect real private information, so use made-up people. Download a backup now and then, and use it to move to another computer.</p>
    <div class="row">${button('Download backup', 'backup')}<label class="btn quiet" for="restore">Restore a backup<input id="restore" type="file" accept=".json,application/json" data-change="restore"></label>${button('Start empty', 'startEmpty', {}, 'quiet')}${button('Load sample data', 'loadSample', {}, 'quiet')}</div></section>`,
  ready() {
    $('#settings').onsubmit = async e => {
      e.preventDefault();
      const v = await readFields(e.target, settingFields), periods = v.periods.split(',').map(x => x.trim()).filter(Boolean);
      const lastUsed = Math.max(-1, ...school.lessons.all.map(l => l.period));
      if (periods.length <= lastUsed) { $('#settings .error').textContent = `Your timetable uses ${lastUsed + 1} lesson times. Clear the later lessons first.`; return; }
      Object.assign(school.settings, v, { periods });
      App.commit('Settings saved.');
    };
  },
  actions: {
    backup: () => download(`school-backup-${today()}.json`, JSON.stringify(school, null, 2), 'application/json'),
    async restore(_, el) {
      try {
        const data = JSON.parse(await el.files[0].text());
        if (!Array.isArray(data.students) || !data.settings) throw new Error();
        const next = new School(data);
        App.undoable('Backup restored.', () => { school = next; });
      } catch { toast('That file is not a backup from this system.'); }
      el.value = '';
    },
    startEmpty: () => App.undoable('All records cleared.', () => { school = new School({ settings: school.settings, accounts: school.staffAccounts }); }),
    loadSample: () => App.undoable('Sample data loaded.', () => { school = new School({ ...sampleSchool(), settings: school.settings, accounts: school.staffAccounts }); }),
  },
});
