const noticeFields = [{ key: 'title', label: 'Title', required: true }, { key: 'text', label: 'Message', type: 'textarea', required: true }, { key: 'pinned', label: 'Show on Home', type: 'select', options: [[false, 'No'], [true, 'Yes']] }];
App.addPage({
  id: 'notices', title: 'Notices', group: 'Office',
  render: () => header('Notices', '', button(icon('plus') + 'Write a notice', 'addNotice')) + (school.notices.size ? `<div class="board">${school.notices.all.sort((a, b) => b.pinned - a.pinned || b.date.localeCompare(a.date)).map(n =>
    `<article class="panel${n.pinned ? ' note' : ''}"><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p><footer><small>${showDate(n.date)}${n.pinned ? ', on Home' : ''}</small><div class="row">${iconButton('edit', `Edit ${n.title}`, 'editNotice', { id: n.id })}${iconButton('bin', `Delete ${n.title}`, 'deleteNotice', { id: n.id })}</div></footer></article>`).join('')}</div>` : empty('No notices yet.')),
  actions: {
    addNotice: () => openForm({ title: 'Write a notice', save: 'Post', fields: noticeFields, onSave: v => school.notices.add({ ...v, date: today() }) }),
    editNotice({ id }) { const n = school.notices.find(+id); openForm({ title: 'Edit notice', fields: noticeFields, values: n, onSave: v => school.notices.update(n.id, v) }); },
    deleteNotice({ id }) { App.undoable('Notice deleted.', () => school.notices.remove(+id)); },
  },
});
