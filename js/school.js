/* The logic. Managers each hold a list; School holds all the managers and saves them. */

class Manager {
  #items; #make; #firstId;
  constructor(rows = [], make, firstId = 1) {
    this.#make = make;
    this.#firstId = firstId;
    this.#items = rows.map(make);
  }
  get all() { return [...this.#items]; }
  get size() { return this.#items.length; }
  nextId() { return this.#items.reduce((max, x) => Math.max(max, x.id), this.#firstId - 1) + 1; }
  // Linear search by ID.
  find(id) {
    for (const item of this.#items) if (item.id === id) return item;
    return null;
  }
  add(data) {
    const item = this.#make({ ...data, id: this.nextId() });
    this.#items.push(item);
    return item;
  }
  // Builds a checked copy first, so a mistake never leaves a half-edited record.
  update(id, changes) {
    const i = this.#items.findIndex(x => x.id === id);
    if (i < 0) return null;
    return this.#items[i] = this.#make({ ...this.#items[i].toJSON(), ...changes, id });
  }
  remove(id) { this.#items = this.#items.filter(x => x.id !== id); }
  removeWhere(test) { this.#items = this.#items.filter(x => !test(x)); }
  toJSON() { return this.#items; }
}

class StudentManager extends Manager {
  constructor(rows) { super(rows, Student.from, 1001); }

  // Linear search: look at every student, one by one, by name or ID.
  search(query, list = this.all) {
    const q = query.trim().toLowerCase();
    const found = [];
    for (const s of list) {
      if (s.name.toLowerCase().includes(q) || String(s.id).includes(q)) found.push(s);
    }
    return found;
  }

  // Bubble sort, highest first. Stops early when a pass makes no swaps.
  static bubbleSort(list, valueOf) {
    const rows = list.map(item => ({ item, value: valueOf(item) ?? -1 }));
    for (let i = 0; i < rows.length - 1; i++) {
      let swapped = false;
      for (let j = 0; j < rows.length - i - 1; j++) {
        if (rows[j].value < rows[j + 1].value) {
          [rows[j], rows[j + 1]] = [rows[j + 1], rows[j]];
          swapped = true;
        }
      }
      if (!swapped) break;
    }
    return rows.map(r => r.item);
  }
}

class School {
  static KEY = 'sms.school.v1';
  static DEFAULTS = { schoolName: 'My School', userName: '', passMark: 50, week: 'mon', currency: '$', look: 'light',
    periods: ['08:00', '09:00', '10:00', '11:15', '12:15', '13:15'] };

  constructor(data = {}) {
    const list = (name, Type) => new Manager(data[name], row => new Type(row));
    this.settings = { ...School.DEFAULTS, ...data.settings };
    this.students = new StudentManager(data.students);
    this.teachers = list('teachers', Teacher);
    this.classes = list('classes', ClassGroup);
    this.courses = list('courses', Course);
    this.lessons = list('lessons', Lesson);
    this.homework = list('homework', Homework);
    this.events = list('events', SchoolEvent);
    this.fees = list('fees', Fee);
    this.books = list('books', Book);
    this.notices = list('notices', Notice);
    this.accounts = list('accounts', Account);
    this.visits = list('visits', Visit);
    this.tests = list('tests', PlannedTest);  // exams, quizzes and projects
    this.health = data.health || {};          // health[studentId] = { blood, allergies, conditions }
    this.marks = data.marks || {};            // marks[assessmentId][studentId] = 0..100
    this.attendance = data.attendance || {};  // attendance[date][studentId] = 'P' | 'L' | 'A'
    this.matchAccounts();
  }

  /* ---- saving ---- */
  save() { this.matchAccounts(); localStorage.setItem(School.KEY, JSON.stringify(this)); }
  static load() {
    const saved = localStorage.getItem(School.KEY);
    return saved ? new School(JSON.parse(saved)) : null;
  }

  /* ---- accounts ---- */
  static STAFF = [['principal', 'Amina Rahman'], ['accountant', 'Samir Haddad'], ['doctor', 'Leila Nasser'], ['librarian', 'Yusuf Karam']];
  // Everyone in the school has exactly one account, and nobody who left keeps one.
  matchAccounts() {
    const has = role => this.accounts.all.some(a => a.role === role);
    if (!has('principal')) for (const [role, name] of School.STAFF) {
      if (!has(role)) this.accounts.add({ role, username: this.freeUsername(role), name: (role === 'principal' && this.settings.userName) || name });
    }
    for (const [role, people] of [['teacher', this.teachers], ['student', this.students]]) {
      this.accounts.removeWhere(a => a.role === role && !people.find(a.personId));
      const known = new Set(this.accounts.all.filter(a => a.role === role).map(a => a.personId));
      for (const p of people.all) if (!known.has(p.id)) {
        const plain = p.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '.');
        this.accounts.add({ role, personId: p.id, username: this.freeUsername(role === 'student' ? String(p.id) : plain || `teacher${p.id}`) });
      }
    }
  }
  freeUsername(wanted) {
    let name = wanted, n = 2;
    while (this.accounts.all.some(a => a.username === name)) name = wanted + n++;
    return name;
  }
  accountName(a) { return (a.role === 'student' ? this.students : a.role === 'teacher' ? this.teachers : null)?.find(a.personId)?.name || a.name; }
  get staffAccounts() { return this.accounts.all.filter(a => a.role !== 'student' && a.role !== 'teacher'); }

  /* ---- people ---- */
  get current() { return this.students.all.filter(s => !s.graduated); }
  inClass(classId) { return this.current.filter(s => s.classId === classId); }
  className(id) { return this.classes.find(id)?.name || 'No class'; }
  // Youngest first, and Grade 2 before Grade 10.
  get classList() {
    return this.classes.all.sort((a, b) => STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage) || a.name.localeCompare(b.name, 'en', { numeric: true }));
  }
  inStage(stage) { return this.current.filter(s => (this.classes.find(s.classId)?.stage || 'Other') === stage); }
  get stages() { return STAGES.filter(x => this.classes.all.some(c => c.stage === x) || (x === 'Other' && this.inStage(x).length)); }
  // Kindergarten gets words instead of percentages, and nobody there passes or fails.
  usesWords(classId) { return this.classes.find(classId)?.stage === 'Kindergarten'; }
  get graded() { return this.current.filter(s => !this.usesWords(s.classId)); }
  coursesOf(classId) { return this.courses.all.filter(c => c.classId === classId); }

  /* ---- grades ---- */
  courseGrade(studentId, course) {
    let total = 0, weights = 0;
    for (const a of course.assessments) {
      const mark = this.marks[a.id]?.[studentId];
      if (mark != null) { total += mark * a.weight; weights += a.weight; }
    }
    return weights ? total / weights : null;
  }
  average(student) {
    if (student.graduated) return student.startingGrade;
    const grades = this.coursesOf(student.classId).map(c => this.courseGrade(student.id, c)).filter(g => g != null);
    return grades.length ? mean(grades) : student.startingGrade;
  }
  courseAverage(course) {
    return mean(this.inClass(course.classId).map(s => this.courseGrade(s.id, course)).filter(g => g != null));
  }
  passed(grade) { return grade >= this.settings.passMark; }
  letter(grade) {
    if (grade == null) return '–';
    return !this.passed(grade) ? 'F' : grade >= 90 ? 'A' : grade >= 80 ? 'B' : grade >= 70 ? 'C' : 'D';
  }
  // Children with word marks come after everyone with a percentage.
  ranked(list = this.current) {
    return StudentManager.bubbleSort(list, s => {
      const grade = this.average(s);
      return grade != null && this.usesWords(s.classId) ? grade / 1000 : grade;
    });
  }
  setMark(assessmentId, studentId, value) {
    const marks = this.marks[assessmentId] ||= {};
    if (value === '') delete marks[studentId]; else marks[studentId] = checkGrade(value);
  }

  /* ---- attendance: late still counts as being there ---- */
  attendanceRate(studentId) {
    let there = 0, days = 0;
    for (const day of Object.values(this.attendance)) {
      if (day[studentId]) { days++; if (day[studentId] !== 'A') there++; }
    }
    return days ? there / days * 100 : null;
  }

  /* ---- actions that touch several lists ---- */
  graduate(id, year) {
    const s = this.students.find(id);
    this.students.update(id, { startingGrade: this.average(s), graduationYear: year, classId: null });
  }
  removeStudent(id) {
    this.students.remove(id);
    this.fees.removeWhere(f => f.studentId === id);
    this.visits.removeWhere(v => v.studentId === id);
    delete this.health[id];
    for (const group of [...Object.values(this.marks), ...Object.values(this.attendance)]) delete group[id];
    for (const b of this.books.all) b.loans = b.loans.filter(l => l.studentId !== id);
    for (const h of this.homework.all) h.handedIn = h.handedIn.filter(x => x !== id);
  }
  removeCourse(id) {
    for (const a of this.courses.find(id).assessments) delete this.marks[a.id];
    this.courses.remove(id);
    this.lessons.removeWhere(l => l.courseId === id);
    this.homework.removeWhere(h => h.courseId === id);
    this.tests.removeWhere(x => x.courseId === id);
  }
  removeTeacher(id) {
    this.teachers.remove(id);
    for (const c of this.courses.all) if (c.teacherId === id) c.teacherId = null;
  }
  placeLesson(courseId, day, period) {
    const course = this.courses.find(courseId);
    const same = this.lessons.all.filter(l => l.day === day && l.period === period);
    for (const l of same) {
      const other = this.courses.find(l.courseId);
      if (other.classId !== course.classId && course.teacherId && other.teacherId === course.teacherId) {
        throw new Error(`${this.teachers.find(course.teacherId).name} already teaches ${other.name} to ${this.className(other.classId)} then.`);
      }
    }
    this.clearLesson(course.classId, day, period);
    this.lessons.add({ courseId, day, period });
  }
  clearLesson(classId, day, period) {
    this.lessons.removeWhere(l => l.day === day && l.period === period && this.courses.find(l.courseId)?.classId === classId);
  }
}

function mean(numbers) { return numbers.length ? numbers.reduce((a, b) => a + b, 0) / numbers.length : null; }
