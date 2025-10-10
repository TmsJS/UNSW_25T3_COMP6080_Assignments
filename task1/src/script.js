// =============== 1.DOM ELEMENTS ==================
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("unswEmail");       
const dateEnrolled = document.getElementById("dateEnrolled");
const major = document.getElementById("major");
// Get all checkboxes first
const allCheckboxes = document.querySelectorAll("input[type='checkbox']");
// Filter out the "Select All" checkbox manually
const hobbies = Array.from(allCheckboxes).filter(cb => cb.id !== "selectAll");
const selectAll = document.getElementById("selectAll");
const resetBtn = document.getElementById("resetButton");  
const output = document.getElementById("outputText");     

// =============== 2.HELPER FUNCTIONS ==================

// 2.1Validate name: only alphabetical characters, 3–50 long
function isValidName(name) {
  return /^[A-Za-z]{3,50}$/.test(name);
}

// 2.2Validate UNSW email based on 2 patterns:
// (1) zID pattern (z + 7 digits)
// (2) firstname.lastname@unsw.edu.au
function isValidEmail(emailStr, first, last) {
  const zidPattern = /^z[0-9]{7}@unsw\.edu\.au$/;
  const namePattern = new RegExp(`^${first}\\.${last}@unsw\\.edu\\.au$`, "i");
  return zidPattern.test(emailStr) || namePattern.test(emailStr);
}

// 2.3Validate date: format DD/MM/YYYY, must be real and not in the future
function isValidDate(dateStr) {
  const datePattern = /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/;
  if (!datePattern.test(dateStr)) return false;

  const [day, month, year] = dateStr.split("/").map(Number);
  const parsed = new Date(year, month - 1, day);
  if (isNaN(parsed)) return false;

  const today = new Date();
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return parsed <= todayDate;
}

// 2.4Calculate days since enrollment (today, yesterday, or X days ago)
function daysSince(dateStr) {
  const [day, month, year] = dateStr.split("/").map(Number);
  const enrolled = new Date(year, month - 1, day);
  const today = new Date();
  const diff = Math.floor((today - enrolled) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "today";
  if (diff === 1) return "yesterday";
  return `${diff} days ago`;
}

const hobbyNames = {
  bouldering: "Bouldering",
  coding: "Coding",
  gaming: "Gaming"
};
// 2.5Return list of selected hobbies
function getHobbies() {
  return Array.from(hobbies)
    .filter(h => h.checked)
    .map(h => hobbyNames[h.id] || h.value);
}

// =============== 3.RENDER FUNCTION ==================
function render() {
  const f = firstName.value.trim();
  const l = lastName.value.trim();
  const e = email.value.trim();
  const d = dateEnrolled.value.trim();
  const m = major.value;
  const selectedHobbies = getHobbies();

  // Step-by-step validation messages
  if (!isValidName(f)) {
    output.value = "Please input a valid first name";
    return;
  }
  if (!isValidName(l)) {
    output.value = "Please input a valid last name";
    return;
  }
  if (!isValidEmail(e, f, l)) {
    output.value = "Please input a valid UNSW email";
    return;
  }
  if (!isValidDate(d)) {
    output.value = "Please input a valid enrolment date";
    return;
  }

  // Determine zID formatting
  let zid = "";
  if (/^z[0-9]{7}@unsw\.edu\.au$/.test(e)) {
    zid = ` (${e.slice(0, 8)})`; // e.g., (z1234567)
  }

  const dayString = daysSince(d);

  // Format hobbies in sentence form
  let hobbyStr = "";
  if (selectedHobbies.length === 0) {
    hobbyStr = "I have no favourite hobbies";
  } else if (selectedHobbies.length === 1) {
    hobbyStr = `my favourite hobby is ${selectedHobbies[0]}`;
  } else if (selectedHobbies.length === 2) {
    hobbyStr = `my favourite hobbies are ${selectedHobbies[0]}, and ${selectedHobbies[1]}`;
  } else {
    hobbyStr = `my favourite hobbies are ${selectedHobbies[0]}, ${selectedHobbies[1]}, and ${selectedHobbies[2]}`;
  }

  // Compose final sentence
  output.value = `My name is ${f} ${l}${zid}, and I enrolled ${dayString}. I major in ${m}, and ${hobbyStr}.`;
}

// =============== 4.EVENT LISTENERS ==================

// Trigger render on blur for text inputs
[firstName, lastName, email, dateEnrolled].forEach(el => {
  el.addEventListener("blur", render);
});

// Trigger render when major or hobbies change
major.addEventListener("change", render);
hobbies.forEach(h => h.addEventListener("change", () => {
  const allChecked = Array.from(hobbies).every(hb => hb.checked);
  selectAll.checked = allChecked;
  render();
}));

// Handle "Select All" checkbox logic
selectAll.addEventListener("change", () => {
  hobbies.forEach(h => h.checked = selectAll.checked);
  render();
});

// Handle reset button
resetBtn.addEventListener("click", () => {
  const form = document.getElementById("mainForm");
  if (form) form.reset(); // only if form exists
  output.value = "";
});

// Initial render
render();
