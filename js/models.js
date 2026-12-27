/* The blueprints. Each class describes one kind of thing in the school.
   Same ideas as the Java version: encapsulation, constructors, inheritance. */

class Person {
  #id; #name;
  constructor({ id, name, email = '', phone = '' }) {
    this.#id = id;
    this.name = name;            // goes through the setter, so it is checked
    this.email = email;
    this.phone = phone;
  }
  get id() { return this.#id; }
  get name() { return this.#name; }
  set name(value) {
    const clean = String(value ?? '').trim();
    if (!clean) throw new Error('Please enter a name.');
    this.#name = clean;
  }
  toJSON() { return { id: this.id, name: this.name, email: this.email, phone: this.phone }; }
}

class Student extends Person {
  #startingGrade = null;
  constructor(data) {
    super(data);
    this.classId = data.classId ?? null;
    this.birthday = data.birthday || '';
    this.guardian = data.guardian || '';
    this.guardianPhone = data.guardianPhone || '';
    this.notes = data.notes || '';
    this.startingGrade = data.startingGrade;
  }
  // Used until the student has marks in a course.
  get startingGrade() { return this.#startingGrade; }
  set startingGrade(value) {
    this.#startingGrade = (value === '' || value == null) ? null : checkGrade(value);
  }
  get graduated() { return false; }
  toString() { return `Name: ${this.name} | ID: ${this.id}`; }
  toJSON() {
    return { ...super.toJSON(), classId: this.classId, birthday: this.birthday, guardian: this.guardian,
      guardianPhone: this.guardianPhone, notes: this.notes, startingGrade: this.startingGrade };
  }
  // Picks the right class when loading saved data.
  static from(data) { return data.graduationYear ? new GraduatedStudent(data) : new Student(data); }
}

class GraduatedStudent extends Student {
  constructor(data) {
    super(data);
    this.graduationYear = Number(data.graduationYear);
  }
  get graduated() { return true; }
  toString() { return `${super.toString()} | Graduation Year: ${this.graduationYear}`; }
  toJSON() { return { ...super.toJSON(), graduationYear: this.graduationYear }; }
}

class Teacher extends Person {
  constructor(data) { super(data); this.subject = data.subject || ''; }
  toJSON() { return { ...super.toJSON(), subject: this.subject }; }
}

/* Simple records that only hold data. */
class Item {
  constructor(data) { Object.assign(this, data); }
  toJSON() { return { ...this }; }
}

/* The parts of the school, youngest first. */
const STAGES = ['Kindergarten', 'Primary', 'Middle', 'High', 'Other'];
class ClassGroup extends Item {
  constructor(data) { super({ ...data, stage: data.stage || ClassGroup.stageOf(data.name) }); }
  // "Grade 7" belongs in Middle. Used when a class was saved without a stage.
  static stageOf(name) {
    if (/^(kg|kinder)/i.test(name)) return 'Kindergarten';
    const year = Number(/\d+/.exec(name)?.[0]);
    return !year || year > 12 ? 'Other' : year <= 5 ? 'Primary' : year <= 8 ? 'Middle' : 'High';
  }
}
class Lesson extends Item {}
class SchoolEvent extends Item {}
class Notice extends Item {}
class Visit extends Item {}
// An exam, a quiz or a project, planned for one course.
class PlannedTest extends Item {
  constructor(data) { super({ time: '', room: '', details: '', ...data }); }
}

// One sign-in. Students and teachers are linked to their record by personId.
class Account extends Item {
  constructor(data) { super({ name: '', personId: null, hash: '', salt: '', ...data }); }
}

class Course extends Item {
  constructor(data) { super({ room: '', teacherId: null, assessments: [], ...data }); }
}
class Homework extends Item {
  constructor(data) { super({ details: '', handedIn: [], ...data }); }
}
class Book extends Item {
  constructor(data) { super({ author: '', copies: 1, loans: [], ...data }); }
  get available() { return this.copies - this.loans.length; }
}
class Fee extends Item {
  constructor(data) { super({ payments: [], ...data }); }
  get paid() { return this.payments.reduce((sum, p) => sum + p.amount, 0); }
  get left() { return Math.max(0, Math.round((this.amount - this.paid) * 100) / 100); }
  pay(amount, date) {
    if (!(amount > 0)) throw new Error('The payment must be more than zero.');
    if (amount > this.left) throw new Error(`That is more than the ${this.left} still owed.`);
    this.payments = [...this.payments, { amount, date }];
  }
}

/* Kindergarten uses words. Each one is stored as a number, so the same sums still work. */
const WORD_MARKS = [[90, 'Doing very well'], [70, 'Doing well'], [45, 'Needs practice']];
const wordMark = grade => WORD_MARKS[grade >= 80 ? 0 : grade >= 58 ? 1 : 2];

function checkGrade(value) {
  const grade = Number(value);
  if (value === '' || !Number.isFinite(grade) || grade < 0 || grade > 100) {
    throw new Error('Grades must be a number between 0 and 100.');
  }
  return grade;
}
