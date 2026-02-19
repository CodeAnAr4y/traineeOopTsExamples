type Lessons = "Biology" | "Math" | "Chemistry" | "Geography";
type Course = 1 | 2 | 3 | 4;

interface PersonInterface {
  name: string;
}

interface StudentInterface extends PersonInterface {
  lessons: Lessons[];
  course: Course;
}

interface ProfessorInterface extends PersonInterface {
  lessons: Lessons[];
  degree: string;
}

abstract class AbstractPerson implements PersonInterface {
  constructor(public readonly name: string) {}

  // полиморфизм: каждый тип говорит по-своему
  abstract sayHello(): string;
}

// 2) Конкретные реализации
class Person extends AbstractPerson {
  override sayHello(): string {
    return `Hello, I am Person, my name is ${this.name}`;
  }
}

class Student extends AbstractPerson implements StudentInterface {
  public readonly lessons: Lessons[];
  public readonly course: Course;

  constructor(student: StudentInterface) {
    super(student.name);
    this.lessons = student.lessons;
    this.course = student.course;
  }

  override sayHello(): string {
    return `Hello, I am Student, my name is ${this.name}, course: ${this.course}`;
  }
}

class Professor extends AbstractPerson implements ProfessorInterface {
  public readonly lessons: Lessons[];
  public readonly degree: string;

  constructor(professor: ProfessorInterface) {
    super(professor.name);
    this.lessons = professor.lessons;
    this.degree = professor.degree;
  }

  override sayHello(): string {
    return `Hello, I am Professor (${this.degree}), my name is ${this.name}`;
  }
}

// -----------------------------
const person = new Person("Archi");

const student = new Student({
  name: "Mira",
  lessons: ["Math", "Biology"],
  course: 2,
});

const professor = new Professor({
  name: "Dr. Stone",
  lessons: ["Chemistry"],
  degree: "PhD",
});

console.log(person.sayHello());
console.log(student.sayHello());
console.log(professor.sayHello());