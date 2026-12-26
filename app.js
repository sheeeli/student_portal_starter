function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "shefer" && password === "student123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных",                semester: 3, grade: 4 },
  { subject: "Операционные системы",       semester: 2, grade: 4 },
  { subject: "Физика",                     semester: 2, grade: 3 },
  { subject: "Математика",                 semester: 1, grade: 5 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter(g => g.semester === semester);
}

function getAverageGrade(grades) {
  const sum = grades.reduce((acc, g) => acc + g.grade, 0);
  return sum / grades.length;
}



const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const loginInput = document.querySelector("#login");
    const pwdInput = document.querySelector("#pwd");
    const login = loginInput.value;
    const password = pwdInput.value;

    loginInput.classList.remove("input--error");
    pwdInput.classList.remove("input--error");

    if (login === "") loginInput.classList.add("input--error");
    if (password === "") pwdInput.classList.add("input--error");

    message.textContent = validateLogin(login, password);

    const isSuccess = login === "shefer" && password === "student123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}


const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("is-active"));
    tabPanels.forEach((p) => p.classList.add("is-hidden"));
    btn.classList.add("is-active");
    document.querySelector(btn.dataset.target).classList.remove("is-hidden");
  });
});


const list = document.querySelector("#grades-list");

if (list) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
  });
}
