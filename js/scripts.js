// Students and grades
let students = [
  { id: "S001", name: "Abakabegna Teshome", password: "12345" },
  { id: "S002", name: "Amanuel Tolessa", password: "12345" },
  { id: "S003", name: "Hunde Dereje", password: "12345" },
  { id: "S004", name: "Zeyneb Fikrdin", password: "12345" },
  { id: "S005", name: "Bontu Mulata", password: "12345" },
  { id: "S006", name: "Marsimoi Abebe", password: "12345" },
  { id: "S007", name: "Amanuel Kinfu", password: "12345" },
  { id: "S008", name: "Israel Mengstu", password: "12345" }
];

let studentsGrades = {};
const subjects = ["Physics", "Maths", "Agriculture", "Afaan Oromo", "ICT", "Chemistry", "Biology", "English"];

function generateRandomGrades() {
  return subjects.map(sub => {
    const mid1 = Math.floor(Math.random() * 21);
    const mid2 = Math.floor(Math.random() * 21);
    const final = Math.floor(Math.random() * 61);
    const total = mid1 + mid2 + final;
    return { subject: sub, mid1, mid2, final, total };
  });
}

students.forEach(stu => {
  studentsGrades[stu.id] = { name: stu.name, grades: generateRandomGrades() };
});

// Admin login
const adminCredentials = { username: "ona", password: "@266234300" };

// Language and Theme
document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("languageSelect");
  const themeToggle = document.getElementById("themeToggle");
  const notificationToggle = document.getElementById("notificationToggle");

  if (langSelect) {
    const savedLang = localStorage.getItem("language") || "en";
    langSelect.value = savedLang;
    applyLanguage(savedLang);

    langSelect.addEventListener("change", () => {
      const lang = langSelect.value;
      localStorage.setItem("language", lang);
      applyLanguage(lang);
    });
  }

  if (themeToggle) {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.classList.toggle("dark-theme", savedTheme === "dark");
    themeToggle.textContent = savedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const newTheme = document.body.classList.contains("dark-theme") ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      themeToggle.textContent = newTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    });
  }

  if (notificationToggle) {
    const savedNotif = localStorage.getItem("notifications") !== "false";
    notificationToggle.checked = savedNotif;

    notificationToggle.addEventListener("change", () => {
      localStorage.setItem("notifications", notificationToggle.checked);
    });
  }
});

// Apply language
function applyLanguage(lang) {
  const translations = {
    en: { settingsTitle: "Settings", settingsDesc: "Customize your experience." },
    om: { settingsTitle: "Qindaa'ina", settingsDesc: "Tajaajila kee qindeessi." },
    am: { settingsTitle: "ማስተካከያ", settingsDesc: "ተሞክሮህን አብቅት።" }
  };
  if (translations[lang]) {
    const title = document.querySelector("h2");
    const desc = document.querySelector("p");
    if (title && desc) {
      title.textContent = translations[lang].settingsTitle;
      desc.textContent = translations[lang].settingsDesc;
    }
  }
}

// Admin dashboard
document.addEventListener("DOMContentLoaded", () => {
  const table = document.querySelector("#adminGradesTable tbody");
  const addForm = document.getElementById("addStudentForm");

  if (table) {
    refreshAdminTable();

    addForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("newStudentName").value;
      const id = document.getElementById("newStudentId").value;
      const password = document.getElementById("newStudentPassword").value;

      if (!studentsGrades[id]) {
        studentsGrades[id] = { name, grades: generateRandomGrades() };
        students.push({ id, name, password });
        refreshAdminTable();
        addForm.reset();
        alert("Student added successfully!");
      } else {
        alert("Student ID already exists!");
      }
    });
  }
});

// Refresh admin table
function refreshAdminTable() {
  const tbody = document.querySelector("#adminGradesTable tbody");
  tbody.innerHTML = "";

  const averages = Object.entries(studentsGrades).map(([id, data]) => {
    const total = data.grades.reduce((sum, g) => sum + g.total, 0);
    return { id, name: data.name, average: total / data.grades.length };
  });

  averages.sort((a, b) => b.average - a.average);

  averages.forEach((student, index) => {
    const status = student.average >= 60 ? "Pass" : "Fail";
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.average.toFixed(2)}</td>
      <td>${index + 1}</td>
      <td>${status}</td>
      <td><button onclick="resetPassword('${student.id}')">Reset Password</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Reset password
function resetPassword(studentId) {
  const newPassword = prompt("Enter a new password for " + studentId + ":");
  if (newPassword) {
    const student = students.find(s => s.id === studentId);
    if (student) {
      student.password = newPassword;
      alert("Password reset successfully!");
    }
  }
}
