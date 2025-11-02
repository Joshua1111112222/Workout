// Exercise Data
const lowerBody = ["Leg Press Machine", "Dumbbell Romanian Deadlift", "Step-Ups", "Glute Bridge", "Plank"];
const upperBody = ["Lat Pulldown", "Dumbbell Chest Press", "Seated Row Machine", "Dumbbell Shoulder Press", "Bicep Curl", "Triceps Kickback"];
const totalBody = ["Bodyweight Squats", "Dumbbell Rows", "Chest Press Machine", "Reverse Lunges", "Shoulder Raises", "Plank or Bird-Dog"];
const cardio = ["Walk / Bike / Elliptical"];

const setsReps = [
  "3x12","3x10","3x10/leg","3x15","3x20-30sec",
  "3x12","3x10","3x12","3x10","3x12","3x12",
  "40sec","40sec","40sec","40sec","40sec","30sec","30-40min"
];

const allExercises = lowerBody.concat(upperBody, totalBody, cardio);

const content = document.getElementById("content");
const weekTabs = document.getElementById("week-tabs");

// Generate Week Buttons
for (let i = 1; i <= 8; i++) {
  const btn = document.createElement("button");
  btn.className = "tab";
  btn.dataset.tab = `week${i}`;
  btn.textContent = `Week ${i}`;
  weekTabs.appendChild(btn);
}

// Tab switching
document.getElementById("tabs").addEventListener("click", (e) => {
  if (e.target.classList.contains("tab")) {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    e.target.classList.add("active");
    const tab = e.target.dataset.tab;
    if (tab === "welcome") showWelcome();
    else if (tab === "summary") showSummary();
    else showWeek(parseInt(tab.replace("week", "")));
  }
});

// Load saved data
function getData() {
  return JSON.parse(localStorage.getItem("carolProgram")) || { weeks: {}, summary: [] };
}

function saveData(data) {
  localStorage.setItem("carolProgram", JSON.stringify(data));
}

// Display Welcome
function showWelcome() {
  content.innerHTML = `
    <h2>Welcome!</h2>
    <p>This is Carol's 8-Week Strength & Heart Health Program.</p>
    <ul>
      <li>Log your weight for each exercise</li>
      <li>Check ✔ when completed</li>
      <li>Track weekly progress (LDL, HDL, Resting HR, Energy)</li>
      <li>Your data is stored locally — no account needed!</li>
    </ul>
  `;
}

// Display Week Sheet
function showWeek(weekNum) {
  const data = getData();
  const week = data.weeks[weekNum] || allExercises.map(ex => ({
    exercise: ex,
    sets: setsReps[allExercises.indexOf(ex)] || "",
    weight: "",
    completed: false,
    notes: ""
  }));

  let html = `<h2>Week ${weekNum}</h2><table><tr>
    <th>Exercise</th><th>Sets/Reps</th><th>Weight (kg/lb)</th><th>✔</th><th>Notes</th></tr>`;

  week.forEach((row, i) => {
    html += `<tr>
      <td>${row.exercise}</td>
      <td>${row.sets}</td>
      <td><input type="text" value="${row.weight}" data-i="${i}" data-type="weight"></td>
      <td><input type="checkbox" ${row.completed ? "checked" : ""} data-i="${i}" data-type="completed"></td>
      <td><input type="text" value="${row.notes}" data-i="${i}" data-type="notes"></td>
    </tr>`;
  });

  html += `</table>`;
  content.innerHTML = html;

  content.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const idx = e.target.dataset.i;
      const type = e.target.dataset.type;
      week[idx][type] = (type === "completed") ? e.target.checked : e.target.value;
      data.weeks[weekNum] = week;
      saveData(data);
    });
  });
}

// Display Summary
function showSummary() {
  const data = getData();
  if (!data.summary.length) {
    data.summary = Array.from({ length: 8 }, (_, i) => ({ week: i + 1, LDL: "", HDL: "", HR: "", energy: "", notes: "" }));
  }

  let html = `<h2>Progress Summary</h2><table><tr>
    <th>Week</th><th>LDL</th><th>HDL</th><th>Resting HR</th><th>Energy 1-10</th><th>Notes</th></tr>`;

  data.summary.forEach((row, i) => {
    html += `<tr>
      <td>${row.week}</td>
      <td><input type="text" value="${row.LDL}" data-i="${i}" data-type="LDL"></td>
      <td><input type="text" value="${row.HDL}" data-i="${i}" data-type="HDL"></td>
      <td><input type="text" value="${row.HR}" data-i="${i}" data-type="HR"></td>
      <td><input type="text" value="${row.energy}" data-i="${i}" data-type="energy"></td>
      <td><input type="text" value="${row.notes}" data-i="${i}" data-type="notes"></td>
    </tr>`;
  });

  html += `</table>`;
  content.innerHTML = html;

  content.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const idx = e.target.dataset.i;
      const type = e.target.dataset.type;
      data.summary[idx][type] = e.target.value;
      saveData(data);
    });
  });
}

// Default tab
showWelcome();
