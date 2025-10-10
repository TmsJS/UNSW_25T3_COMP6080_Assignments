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

