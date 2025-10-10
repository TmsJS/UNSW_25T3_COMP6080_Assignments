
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

  // ---- 3. Date difference helper ----
  function getDateDiff(dateStr) {
    const [d, m, y] = dateStr.split("/").map(Number);
    const enrolled = new Date(y, m - 1, d);
    const today = new Date();
    enrolled.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    const diff = Math.floor((today - enrolled) / (1000 * 60 * 60 * 24));
    if (diff === 0) return "today";
    if (diff === 1) return "yesterday";
    return `${diff} days ago`;
  }

  // ---- 4. Main render function ----
  function render() {
    let f = firstName.value.trim();
    let l = lastName.value.trim();
    let e = email.value.trim();
    let d = dateEnrolled.value.trim();
    let m = major.value;
    
    if (!validateName(f)) {
      output.value = "Please input a valid first name";
      return;
    }
    if (!validateName(l)) {
      output.value = "Please input a valid last name";
      return;
    }
    if (!validateEmail(f, l, e)) {
      output.value = "Please input a valid UNSW email";
      return;
    }
    if (!validateDate(d)) {
      output.value = "Please input a valid enrolment date";
      return;
    }

    // dealing zID
    let zidPart = "";
    if (/^z[0-9]{7}@unsw\.edu\.au$/.test(e)) {
      zidPart = ` (${e.split("@")[0]})`;
    }

    // call getDateDiff() function
    const enrolStr = getDateDiff(d);

    // hobby
    const selected = Array.from(hobbies).filter(h => h.checked).map(h => h.value);
    let hobbyStr = "";
    if (selected.length === 0) {
      hobbyStr = "I have no favourite hobbies";
    } else if (selected.length === 1) {
      hobbyStr = `my favourite hobby is ${selected[0]}`;
    } else if (selected.length === 2) {
      hobbyStr = `my favourite hobbies are ${selected[0]}, and ${selected[1]}`;
    } else {
      hobbyStr = `my favourite hobbies are ${selected[0]}, ${selected[1]}, and ${selected[2]}`;
    }

    output.value = `My name is ${f} ${l}${zidPart}, and I enrolled ${enrolStr}. I major in ${m}, and ${hobbyStr}.`;
  }

  // ---- 5. Event bindings ----
  [firstName, lastName, email, dateEnrolled].forEach(el => {
    el.addEventListener("blur", render);
  });
  major.addEventListener("change", render);

  hobbies.forEach(h => h.addEventListener("change", render));
  selectAll.addEventListener("change", render);

  //reset
  resetBtn.addEventListener("click", () => {
    document.querySelector("form").reset();
    output.value = "";
  });

});
