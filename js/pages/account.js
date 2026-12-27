/* My account: for everyone. Accounts: the principal's list of who can sign in. */
const passwordFields = [{ key: 'old', label: 'Password now', type: 'password', required: true, auto: 'current-password' },
  { key: 'fresh', label: 'New password', type: 'password', required: true, half: true, auto: 'new-password', hint: 'At least 8 characters.' }, { key: 'again', label: 'New password again', type: 'password', required: true, half: true, auto: 'new-password' }];
App.addPage({
  id: 'account', title: 'My account', group: 'More',
  render() {
    const a = Me.account;
    return header('My account', '', button('Sign out', 'signOut', {}, 'quiet')) + `<div class="grid two"><section class="panel"><h2 translate="no">${esc(school.accountName(a))}</h2>
      <dl class="facts"><div><dt>Role</dt><dd>${ROLES[a.role]}</dd></div><div><dt>Username</dt><dd translate="no">${esc(a.username)}</dd></div></dl><br>${languagePicker('my-language')}</section>
      <section class="panel"><h2>Password</h2><p class="lead">${a.hash ? 'You chose your own password.' : 'You still have the first password. Choose your own.'}</p>${button('Change password', 'changePassword')}</section></div>`;
  },
  actions: {
    changePassword: () => openForm({ title: 'Change password', fields: passwordFields, async onSave(v) {
      const a = Me.account;
      if (!await passwordFits(a, v.old)) throw new Error('Your password now is not right.');
      if (v.fresh !== v.again) throw new Error('The two new passwords are different.');
      school.accounts.update(a.id, await newPassword(v.fresh)); toast('Password changed.');
    } }),
  },
});

const AccountList = { role: 'staff' };
const staffRoles = ['principal', 'accountant', 'doctor', 'librarian'];
const isStaff = a => staffRoles.includes(a.role);
const checkUsername = (username, id) => {
  const clean = username.trim().toLowerCase();
  if (!clean || /\s/.test(clean)) throw new Error('A username cannot have spaces.');
  if (school.accounts.all.some(a => a.username === clean && a.id !== id)) throw new Error('Someone already has that username.');
  return clean;
};
App.addPage({
  id: 'accounts', title: 'Accounts', group: 'People',
  render: () => header('Accounts', 'Students and teachers get an account by themselves when you add them.', button(icon('plus') + 'Add staff account', 'addAccount')) +
    `<div class="filters">${picker('accountRole', 'Show', [['staff', 'Office staff'], ['teacher', 'Teachers'], ['student', 'Students']], AccountList.role)}</div>
    <section class="panel">${table(['Name', 'Role', 'Username', 'Password', ''], school.accounts.all.filter(a => AccountList.role === 'staff' ? isStaff(a) : a.role === AccountList.role).map(a => [
      `<b translate="no">${esc(school.accountName(a))}</b>`, ROLES[a.role], `<span translate="no">${esc(a.username)}</span>`, a.hash ? tag('Their own', 'good') : tag('First password', 'warn'),
      `<div class="row end">${a.hash ? button('Reset password', 'resetPassword', { id: a.id }, 'quiet small') : ''}${iconButton('edit', `Edit ${a.username}`, 'editAccount', { id: a.id })}${isStaff(a) && a.id !== Me.id ? iconButton('bin', `Delete ${a.username}`, 'deleteAccount', { id: a.id }) : ''}</div>`]), 'No accounts here yet.')}</section>`,
  actions: {
    accountRole(_, el) { AccountList.role = el.value; App.render(); },
    addAccount: () => openForm({ title: 'Add staff account', save: 'Add', fields: [{ key: 'name', label: 'Full name', required: true }, { key: 'role', label: 'Role', type: 'select', options: staffRoles.map(r => [r, ROLES[r]]), half: true }, { key: 'username', label: 'Username', required: true, half: true }],
      onSave(v) { school.accounts.add({ ...v, username: checkUsername(v.username) }); AccountList.role = 'staff'; toast(`Account added. The first password is ${FIRST_PASSWORD}.`); } }),
    editAccount({ id }) {
      const a = school.accounts.find(+id);
      openForm({ title: 'Edit account', values: a, fields: [...(isStaff(a) ? [{ key: 'name', label: 'Full name', required: true }] : []), { key: 'username', label: 'Username', required: true }],
        onSave: v => { school.accounts.update(a.id, { ...v, username: checkUsername(v.username, a.id) }); toast('Saved.'); } });
    },
    resetPassword({ id }) { App.undoable(`Password reset to ${FIRST_PASSWORD}.`, () => school.accounts.update(+id, { hash: '', salt: '' })); },
    deleteAccount({ id }) { if (+id !== Me.id) App.undoable('Account deleted.', () => school.accounts.remove(+id)); },
  },
});
