function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

console.log("=== Валидация логина ===");
console.log(validateLogin("", ""));                    // Заполните оба поля
console.log(validateLogin("ivanov", "wrong"));         // Неверный логин или пароль
console.log(validateLogin("ivanov", "student123"));    // Добро пожаловать!


const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных",              semester: 3, grade: 4 },
  { subject: "Операционные системы",     semester: 2, grade: 4 },
  { subject: "Физика",                   semester: 2, grade: 3 },
  { subject: "Математика",               semester: 1, grade: 5 },
];



function getGradesBySemester(grades, semester) {
  return grades.filter(g => g.semester === semester);
}

function getAverageGrade(grades) {
  const sum = grades.reduce((acc, g) => acc + g.grade, 0);
  return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
  const filtered = getGradesBySemester(grades, semester);
  if (filtered.length === 0) return 0;
  const sum = filtered.reduce((acc, g) => acc + g.grade, 0);
  return sum / filtered.length;
}

function getBestSubject(grades) {
  return grades.reduce((best, g) => g.grade > best.grade ? g : best);
}


console.log("\n=== Массив оценок ===");
console.log(grades);

console.log("\n=== Оценки за 3 семестр ===");
console.log(getGradesBySemester(grades, 3));

console.log("\n=== Средний балл по всем ===");
console.log(getAverageGrade(grades));

console.log("\n=== Средний балл за 3 семестр (ДЗ) ===");
console.log(getAverageGradeBySemester(grades, 3));

console.log("\n=== Лучший предмет (ДЗ) ===");
console.log(getBestSubject(grades));