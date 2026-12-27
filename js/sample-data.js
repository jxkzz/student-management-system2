/* Made-up records so the app is not empty the first time. Settings > Start empty removes them. */

/* Five children a class, with the grade each one is aiming for. Class 1 is
   Kindergarten, class 2 is Grade 1, and so on up to class 13, Grade 12. */
const SAMPLE_CLASSES = [
  ['Kindergarten', 'Mila Haddad 92, Karim Aziz 74, Lulu Nasser 88, Sami Khalil 46, Dana Issa 71'],
  ['Grade 1', 'Ziad Rahal 84, Nour Hamdan 93, Elias Khoury 68, Rana Saad 77, Jad Mansour 59'],
  ['Grade 2', 'Leen Darwish 89, Hadi Omari 72, Maya Sabbagh 95, Fares Qasim 64, Tala Najm 81'],
  ['Grade 3', 'Rayan Farouk 76, Yara Saleh 90, Bilal Shami 55, Joud Karim 83, Selma Tahan 69'],
  ['Grade 4', 'Anas Barakat 71, Farah Zein 94, Malik Shadid 48, Lana Hakim 86, Omar Jaber 79'],
  ['Grade 5', 'Hala Mourad 82, Idris Amin 67, Celine Awad 91, Nabil Harb 74, Ruba Salem 60'],
  ['Grade 6', 'Tamer Yousef 78, Aya Kanaan 87, Basel Odeh 62, Judy Rizk 96, Walid Nader 53'],
  ['Grade 7', 'Lara Sayegh 85, Hassan Daher 73, Amal Fares 92, Majd Awwad 44, Nadine Taha 80'],
  ['Grade 8', 'Kareem Halabi 69, Sana Mousa 88, Imad Qasem 75, Rita Sleiman 97, Yazan Hamad 57'],
  ['Grade 9', 'Nadia Kassem 83, Amir Tawil 70, Joelle Najjar 91, Mazen Issa 61, Huda Bakri 77'],
  // Maryam, Omar, Sara and Ahmed come from the original project.
  ['Grade 10', 'Maryam 95, Omar 92, Sara 45, Ahmed 35, Layla Haddad 78'],
  ['Grade 11', 'Hana Saleh 88, Zaid Nasser 71, Noor Aziz 97, Tariq Mansour 58, Salma Farouk 83'],
  ['Grade 12', 'Jana Khoury 91, Khalid Omari 74, Reem Shadid 86, Faris Qasim 62, Lina Barakat 79'],
];
const SAMPLE_GRADE_10 = 11;            // the class the original students belong to

/* What each part of the school learns, who teaches it, and how it is marked. */
const SAMPLE_SUBJECTS = {
  Kindergarten: { marks: [['This term', 100]], teach: [['Reading and stories', 'Mona Shaheen'], ['Numbers', 'Mona Shaheen'], ['Art', 'Mona Shaheen'], ['Music', 'Mona Shaheen'], ['Nature', 'Mona Shaheen']] },
  Primary: { marks: [['Classwork', 50], ['Homework', 20], ['Test', 30]], teach: [['Reading', 'Samar Aoun'], ['Mathematics', 'Fadi Hamdan'], ['Science', 'Rula Khatib'], ['Art', 'Maher Zaki'], ['Sports', 'Nada Fakhoury']] },
  Middle: { marks: [['Quiz', 20], ['Midterm', 30], ['Project', 50]], teach: [['English', 'Lamia Suleiman'], ['Mathematics', 'Ghassan Tamer'], ['Science', 'Dina Masri'], ['History', 'Issam Younes'], ['Computer Science', 'Rasha Atallah']] },
  High: { marks: [['Quiz', 20], ['Midterm', 30], ['Project', 50]], teach: [['Mathematics', 'Huda Salem'], ['Physics', 'Rami Najjar'], ['English', 'Dalia Amin'], ['Computer Science', 'Nabil Sabri'], ['Biology', 'Suha Karam']] },
};

function sampleSchool() {
  const today = new Date();
  const day = n => isoDate(addDays(today, n));
  const email = name => `${name.toLowerCase().replace(' ', '.')}@example.com`;
  const byStage = {};                  // how many classes each stage has so far
  const classes = SAMPLE_CLASSES.map(([name], i) => {
    const stage = ClassGroup.stageOf(name);
    byStage[stage] = (byStage[stage] ?? -1) + 1;
    return { id: i + 1, name, stage, color: byStage[stage] };
  });

  const originals = ['Maryam', 'Omar', 'Sara', 'Ahmed'];
  const students = SAMPLE_CLASSES.flatMap(([, list], year) => list.split(', ').map(text => {
    const [, name, grade] = /^(.+) (\d+)$/.exec(text);
    return { name, classId: year + 1, startingGrade: Number(grade) };
  })).map((s, i) => ({
    ...s, id: originals.includes(s.name) ? 1001 + originals.indexOf(s.name) : 2001 + i,
    email: s.classId > 6 ? email(s.name) : '',
    guardian: `Parent of ${s.name.split(' ')[0]}`, guardianPhone: `555-01${10 + i}`,
    birthday: `${today.getFullYear() - 4 - s.classId}-${String(i % 12 + 1).padStart(2, '0')}-${String(i % 27 + 1).padStart(2, '0')}`,
  }));

  const teachers = [];
  for (const [stage, { teach }] of Object.entries(SAMPLE_SUBJECTS)) {
    for (const [subject, name] of teach) {
      if (!teachers.some(t => t.name === name)) teachers.push({ id: teachers.length + 1, name, subject: stage === 'Kindergarten' ? stage : subject, email: email(name), phone: `555-01${80 + teachers.length}` });
    }
  }

  const courses = [], lessons = [], marks = {};
  for (const cls of classes) SAMPLE_SUBJECTS[cls.stage].teach.forEach(([name, teacher], k) => {
    const id = courses.length + 1;
    const assessments = SAMPLE_SUBJECTS[cls.stage].marks.map(([title, weight], a) => ({ id: `${id}-${a + 1}`, name: title, weight }));
    courses.push({ id, name, classId: cls.id, teacherId: teachers.find(t => t.name === teacher).id, room: cls.id === 1 ? 'Garden room' : `Room ${cls.id - 1}0${k + 1}`, assessments });
    assessments.forEach((a, n) => {
      marks[a.id] = {};
      students.filter(s => s.classId === cls.id).forEach(s => {
        const wobble = (s.id * 7 + id * 5 + n * 11) % 13 - 6;
        const mark = Math.max(0, Math.min(100, s.startingGrade + wobble));
        marks[a.id][s.id] = cls.id === 1 ? wordMark(mark)[0] : mark;
      });
    });
    // Each teacher rotates through the classes of a stage, so nobody is double-booked.
    for (let d = 0; d < 5; d++) lessons.push({ id: lessons.length + 1, courseId: id, day: d, period: (k + cls.color + d) % 5 });
  });
  const courseId = (className, name) => courses.find(c => c.name === name && c.classId === classes.find(x => x.name === className).id).id;
  const studentId = name => students.find(s => s.name === name).id;

  const attendance = {};
  for (let n = 0, found = 0; found < 10; n--) {
    const date = addDays(today, n);
    if ([0, 6].includes(date.getDay())) continue;
    found++;
    attendance[isoDate(date)] = Object.fromEntries(students.map(s => {
      const roll = (s.id * 3 + found * 7) % 19;
      return [s.id, roll === 0 || (s.id === 1004 && found % 3 === 0) ? 'A' : roll < 3 ? 'L' : 'P'];
    }));
  }

  const health = Object.fromEntries(students.map((s, i) => [s.id, { blood: ['O+', 'A+', 'B+', 'A-', 'O-', 'AB+'][i % 6], allergies: { 3: 'Peanuts', 17: 'Milk', 31: 'Bee stings', 52: 'Pollen' }[i] || '', conditions: i === 17 || i === 40 ? 'Asthma, carries an inhaler' : '' }]));
  const visits = [['Maryam', 'Headache', 'Rested for 20 minutes', -1], ['Bilal Shami', 'Scraped knee', 'Cleaned and covered', -2], ['Lulu Nasser', 'Stomach ache', 'Went home early', -4], ['Tariq Mansour', 'Eye test', 'All fine', -9]]
    .map(([name, reason, care, n], i) => ({ id: i + 1, studentId: studentId(name), reason, care, date: day(n) }));

  // Exams fall on school days in a row, one a day for each class. Kindergarten has none.
  const schoolDays = [];
  for (let n = 1; schoolDays.length < 25; n++) if (![0, 6].includes(addDays(today, n).getDay())) schoolDays.push(day(n));
  const tests = classes.filter(c => c.stage !== 'Kindergarten').flatMap(c => {
    const own = courses.filter(x => x.classId === c.id), plan = (kind, k, title, at, time, details = '') => ({ kind, courseId: own[k].id, title, date: schoolDays[at], time, room: own[k].room, details });
    return [
      plan('Quiz', c.id % 5, 'Short quiz', 1 + c.id % 3, '10:00', 'Bring a pencil.'), plan('Quiz', (c.id + 2) % 5, 'Chapter 3 quiz', 5 + c.id % 3, '09:00', 'Read chapter 3 again.'),
      ...(c.stage === 'Primary' ? [] : [plan('Project', (c.id + 1) % 5, 'Group project', 6 + c.id % 4, '', 'Work in groups of two or three.'), plan('Project', (c.id + 3) % 5, 'Final project', 11 + c.id % 3, '', 'Hand in your work and a short summary.')]),
      ...own.map((_, k) => plan('Exam', (k + c.id) % 5, 'Term exam', 15 + k, k % 2 ? '11:00' : '09:00')),
    ];
  }).map((x, i) => ({ id: i + 1, ...x }));

  return {
    health, visits, tests, students, teachers, classes, courses, lessons, marks, attendance,
    homework: [['Grade 10', 'Mathematics', 'Quadratic equations, page 42', 3, 'Solve questions 1 to 8. Show every step.'], ['Grade 10', 'Computer Science', 'Bubble sort worksheet', 5, 'Sort 7, 3, 9, 1, 5 from highest to lowest. Write the list after every swap.'],
      ['Grade 3', 'Reading', 'Read chapter 4 together', 2, 'Read with someone at home, then draw your favourite part.'], ['Grade 7', 'History', 'Poster about an old city', 7, 'Choose one old city. Show where it is, who lived there and why it mattered.'], ['Grade 11', 'English', 'Essay on a book you love', 8, 'Write about 300 words. Say what happens and why you would lend it to a friend.'], ['Grade 12', 'Biology', 'Lab report', -2, 'Write what you did, what you saw and what you learned.']]
      .map(([cls, course, title, due, details], i) => ({ id: i + 1, courseId: courseId(cls, course), title, details, due: day(due), handedIn: i === 5 ? ['Jana Khoury', 'Reem Shadid', 'Faris Qasim'].map(studentId) : [] })),
    events: [['Kindergarten picnic', 'Event', 9], ['Parents evening', 'Meeting', 10], ['Science fair', 'Event', 17]]
      .map(([title, type, n], i) => ({ id: i + 1, title, type, date: day(n) })),
    fees: students.map((s, i) => ({ id: i + 1, studentId: s.id, title: 'Term fee', amount: s.classId === 1 ? 400 : s.classId <= 6 ? 500 : 600, due: day(i % 7 === 1 ? -6 : 14) }))
      .map((f, i) => ({ ...f, payments: i % 3 === 0 ? [{ amount: f.amount, date: day(-20) }] : i % 3 === 1 ? [{ amount: 250, date: day(-12) }] : [] })),
    books: [['Head First Java', 'Kathy Sierra and Bert Bates', 3, 'Maryam', 4], ['Little Women', 'Louisa May Alcott', 4, 'Rita Sleiman', 9], ['The Prophet', 'Kahlil Gibran', 2], ['A Brief History of Time', 'Stephen Hawking', 1, 'Noor Aziz', -3],
      ['The Very Hungry Caterpillar', 'Eric Carle', 5, 'Mila Haddad', 6], ['Matilda', 'Roald Dahl', 3, 'Farah Zein', 11], ['The Little Prince', 'Antoine de Saint-Exupéry', 4]]
      .map(([title, author, copies, who, due], i) => ({ id: i + 1, title, author, copies, loans: who ? [{ studentId: studentId(who), due: day(due) }] : [] })),
    notices: [{ id: 1, title: 'Welcome', text: 'This is a sample school. Look around and try things.', date: day(0), pinned: true },
      { id: 2, title: 'Science fair sign-up', text: 'Hand your project idea to your science teacher this week.', date: day(-1), pinned: false }],
  };
}

/* First visit: bring over students saved by the original version of this website. */
function firstSchool() {
  const data = sampleSchool();
  let old = null;
  try { old = JSON.parse(localStorage.getItem('savedStudentsData')); } catch { /* nothing usable saved */ }
  if (Array.isArray(old)) {
    data.students = data.students.filter(s => s.id > 1004);
    for (const id of [1001, 1002, 1003, 1004]) {
      for (const group of [...Object.values(data.marks), ...Object.values(data.attendance)]) delete group[id];
    }
    data.homework.forEach(h => h.handedIn = (h.handedIn || []).filter(id => id > 1004));
    for (const s of old) {
      if (!s?.name || !(s.id > 0) || data.students.some(x => x.id === Number(s.id))) continue;
      const grade = Math.min(100, Math.max(0, Number(s.grade) || 0));
      data.students.push({ id: Number(s.id), name: String(s.name), startingGrade: grade, classId: SAMPLE_GRADE_10 });
    }
    const ids = new Set(data.students.map(s => s.id));
    data.fees = data.fees.filter(f => f.studentId > 1004);
    data.visits = data.visits.filter(v => v.studentId > 1004);
    for (const id of [1001, 1002, 1003, 1004]) delete data.health[id];
    data.books.forEach(b => b.loans = b.loans.filter(l => ids.has(l.studentId)));
  }
  return new School(data);
}
