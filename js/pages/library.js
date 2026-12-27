const bookFields = [{ key: 'title', label: 'Title', required: true }, { key: 'author', label: 'Author', half: true }, { key: 'copies', label: 'Copies', type: 'number', min: 1, step: 1, required: true, half: true }];
App.addPage({
  id: 'library', title: 'Library', group: 'Office',
  render: () => header('Library', '', button(icon('plus') + 'Add book', 'addBook')) + `<section class="panel">${table(['Book', 'On the shelf', ...(Me.is('teacher') ? [] : [Me.is('student') ? 'You have it' : 'Borrowed by', ''])], school.books.all.sort((a, b) => a.title.localeCompare(b.title)).map(b => [
    `<b>${esc(b.title)}</b><small>${esc(b.author)}</small>`, `${b.available} of ${b.copies}`,
    ...(Me.is('teacher') ? [] : [b.loans.map((l, i) => Me.is('student') && l.studentId !== Me.personId ? '' : `<div class="loan"><span>${Me.is('student') ? '' : `<span translate="no">${esc(school.students.find(l.studentId).name)}</span>`}<small>Due ${showDate(l.due)}</small></span>${l.due < today() ? tag('Late', 'bad') : ''}${button('Return', 'returnBook', { id: b.id, i }, 'quiet small')}</div>`).join('') || (Me.is('student') ? 'No' : 'Nobody'),
    `<div class="row end">${b.available > 0 ? button('Lend', 'lendBook', { id: b.id }, 'small') : ''}${iconButton('edit', `Edit ${b.title}`, 'editBook', { id: b.id })}${iconButton('bin', `Delete ${b.title}`, 'deleteBook', { id: b.id })}</div>`])]), 'No books yet.')}</section>`,
  actions: {
    addBook: () => openForm({ title: 'Add a book', save: 'Add book', fields: bookFields, values: { copies: 1 }, onSave: v => school.books.add(v) }),
    editBook({ id }) { const b = school.books.find(+id); openForm({ title: 'Edit book', fields: bookFields, values: b, onSave(v) { if (v.copies < b.loans.length) throw new Error(`${b.loans.length} copies are borrowed right now.`); school.books.update(b.id, v); } }); },
    deleteBook({ id }) { App.undoable('Book deleted.', () => school.books.remove(+id)); },
    lendBook({ id }) {
      const b = school.books.find(+id), free = studentOptions().filter(([s]) => !b.loans.some(l => l.studentId === s));
      if (!free.length) return toast('No student to lend it to.');
      openForm({ title: `Lend ${b.title}`, save: 'Lend', values: { due: isoDate(addDays(new Date(), 14)) }, fields: [{ key: 'studentId', label: 'Student', type: 'select', options: free }, { key: 'due', label: 'Bring back by', type: 'date', required: true }],
        onSave: v => school.books.update(b.id, { loans: [...b.loans, v] }) });
    },
    returnBook({ id, i }) { const b = school.books.find(+id); App.undoable(`${b.title} returned.`, () => { b.loans = b.loans.filter((_, n) => n !== +i); }); },
  },
});
