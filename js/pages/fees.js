const FeeList = { show: '' };
const feeState = f => !f.left ? 'paid' : f.due < today() ? 'overdue' : 'open';
App.addPage({
  id: 'fees', title: 'Fees', group: 'Office',
  render() {
    const own = Me.is('student'), all = school.fees.all.filter(f => !own || f.studentId === Me.personId), total = key => all.reduce((n, f) => n + f[key], 0), late = all.filter(f => feeState(f) === 'overdue').reduce((n, f) => n + f.left, 0);
    const list = all.filter(f => !FeeList.show || feeState(f) === FeeList.show).sort(byDate('due'));
    return header('Fees', own ? 'Pay at the school office.' : 'Keeps a record of payments. It does not take money.', button(icon('plus') + 'Add fee', 'addFee')) +
      `<dl class="figures big"><div><dt>Received</dt><dd>${money(total('paid'))}</dd></div><div><dt>Still owed</dt><dd>${money(total('left'))}</dd></div><div><dt>Overdue</dt><dd>${money(late)}</dd></div></dl>
      <div class="filters">${picker('feeShow', 'Show', [['', 'All fees'], ['overdue', 'Overdue'], ['open', 'Not due yet'], ['paid', 'Paid']], FeeList.show)}</div>
      <section class="panel">${table(['Student', 'Fee', 'Due', 'Paid', 'Status', ''], list.map(f => [studentCell(school.students.find(f.studentId)), `<b>${esc(f.title)}</b>`, showDate(f.due), `${money(f.paid)} of ${money(f.amount)}`,
        { paid: tag('Paid', 'good'), overdue: tag('Overdue', 'bad'), open: tag('Open', 'warn') }[feeState(f)],
        `<div class="row end">${f.left ? button('Record payment', 'pay', { id: f.id }, 'quiet small') : ''}${iconButton('bin', `Delete ${f.title}`, 'deleteFee', { id: f.id })}</div>`]), 'No fees to show.')}</section>`;
  },
  actions: {
    feeShow(_, el) { FeeList.show = el.value; App.render(); },
    addFee() {
      if (!school.current.length) return toast('Add a student first.');
      openForm({ title: 'Add a fee', save: 'Add fee', values: { due: isoDate(addDays(new Date(), 30)) }, fields: [
        { key: 'who', label: 'For', type: 'select', options: [...school.classes.all.map(c => ['c' + c.id, `Everyone in ${c.name}`]), ...studentOptions()] },
        { key: 'title', label: 'What for', required: true }, { key: 'amount', label: 'Amount', type: 'number', min: 0.01, step: 0.01, required: true, half: true }, { key: 'due', label: 'Due', type: 'date', required: true, half: true }],
        onSave({ who, ...v }) {
          const ids = typeof who === 'string' ? school.inClass(+who.slice(1)).map(s => s.id) : [who];
          if (!ids.length) throw new Error('There are no students in that class.');
          ids.forEach(studentId => school.fees.add({ ...v, studentId })); toast(`${count(ids.length, 'fee')} added.`);
        } });
    },
    pay({ id }) {
      const f = school.fees.find(+id);
      openForm({ title: 'Record a payment', save: 'Record', values: { amount: f.left, date: today() }, fields: [{ key: 'amount', label: `Amount (${money(f.left)} owed)`, type: 'number', min: 0.01, step: 0.01, required: true, half: true }, { key: 'date', label: 'Date', type: 'date', required: true, half: true }],
        onSave: v => { f.pay(v.amount, v.date); toast('Payment recorded.'); } });
    },
    deleteFee({ id }) { App.undoable('Fee deleted.', () => school.fees.remove(+id)); },
  },
});
