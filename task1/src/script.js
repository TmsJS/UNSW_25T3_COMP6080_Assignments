
// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {

  // ---- 1. Get DOM elements ----
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const dateEnrolled = document.getElementById("dateEnrolled");
  const major = document.getElementById("major");

  const hobbies = document.querySelectorAll("input[name='hobby']");
  const selectAll = document.getElementById("selectAll");

  const resetBtn = document.getElementById("resetBtn");
  const output = document.getElementById("output");

  // ---- 2. Validation helpers ----
  function validateName(name) {
    return /^[A-Za-z]{3,50}$/.test(name);
  }

  function validateEmail(first, last, emailVal) {
    const zidRegex = /^z[0-9]{7}@unsw\.edu\.au$/;
    const nameRegex = new RegExp(`^${first}\\.${last}@unsw\\.edu\\.au$`, "i");
    return zidRegex.test(emailVal) || nameRegex.test(emailVal);
  }

  function validateDate(dateStr) {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) return false;
    const [d, m, y] = dateStr.split("/").map(Number);
    const date = new Date(y, m - 1, d);
    if (isNaN(date)) return false;
    const today = new Date();
    date.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    return date <= today;
  }
