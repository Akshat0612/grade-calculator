// app.js - Grade Calculator
// Stores marks in memory and updates the page.

const marks = [];

function addMark(mark) {
  const value = Number(mark);
  if (Number.isNaN(value) || value < 0 || value > 100) {
    return false;
  }
  marks.push(value);
  return true;
}

function calculateTotal() {
  return marks.reduce((sum, mark) => sum + mark, 0);
}

function calculateAverage() {
  if (marks.length === 0) return 0;
  return calculateTotal() / marks.length;
}

function calculateGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function isPassing(average) {
  return average >= 60;
}

function calculateWeighted(weights) {
  if (marks.length === 0 || weights.length !== marks.length) return 0;
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  return marks.reduce((sum, mark, i) => sum + mark * weights[i], 0) / totalWeight;
}

// --- page wiring (browser only) ---
if (typeof document !== "undefined") {
  const markInput = document.getElementById("markInput");
  const markList = document.getElementById("markList");
  const totalOut = document.getElementById("totalOut");
  const averageOut = document.getElementById("averageOut");
  const gradeOut = document.getElementById("gradeOut");

  function render() {
    markList.innerHTML = marks.map((m) => `<li>${m}</li>`).join("");
    const avg = calculateAverage();
    totalOut.textContent = calculateTotal();
    averageOut.textContent = avg.toFixed(2);
    gradeOut.textContent = marks.length ? calculateGrade(avg) : "-";
  }

  document.getElementById("addBtn").addEventListener("click", () => {
    if (addMark(markInput.value)) { markInput.value = ""; render(); }
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    marks.length = 0; render();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { addMark, calculateTotal, calculateAverage, calculateGrade, isPassing, calculateWeighted };
}