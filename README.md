# Changelog

0.0.1 - Update **1.2. Actions blur** event specification to include _First Name_ and _Last Name_ rather than _Full Name_.

# Assessment 2 (Vanilla JS)

[Please see course website for full spec](https://cgi.cse.unsw.edu.au/~cs6080/NOW/assessments/assignments/ass2)

This assignment is due **_Friday the 10th of October, 8pm_**.

Please run `./util/setup.sh` in your terminal before you begin. This will set up some checks in relation to the "Git Commit Requirements".

## Your Task - FunForm

### 1. Overview

The HTML page in `task1/src/index.html` displays a series of inputs, and when valid, outputs a "summary" of this information in the textarea at the bottom of the page.

![](./task1/page.PNG)

You are going to make this form dynamic and interactive through use of Javascript only **(Modification or addition of any HTML or CSS is prohibited)**.

#### 1.1. The page

The page consists of a:

- Form
  - Text input for `First Name` and `Last Name`, valid input:
    - each must be between 3 and 50 alphabetical characters inclusive. For e.g. `bob`
  - Text input for `UNSW Email`, valid input must either:
    - start with a lowercase "z" directly followed by 7 numbers and "@unsw.edu.au". This means it must match the regex expression "^z[0-9]{7}@unsw\\.edu\\.au$". For e.g. `z1234567@unsw.edu.au`.
    - or, start with the value of `First Name` and `Last Name` connected by a full stop, and directly followed by "@unsw.edu.au". For e.g. `first.last@unsw.edu.au`.
  - Text input for `Date Enrolled`, valid input:
    - must be in the exact format "DD/MM/YYYY" and must be a valid date. This means it must match the regex expression "^\[0-9]{2}\/[0-9]{2}\/[0-9]{4}$" and when trying to parse it with the Javascript date object it does not return NaN. For e.g. `01/01/2025`
    - must be a date in the past (including the current day). For e.g. if today is `10/06/2025` then `10/06/2025` and `01/01/2025` are both valid.
  - Dropdown for `Major`(Artificial Intelligence (default), Computer Networks, Computer Science, Database Systems, and Security Engineering).
  - Checkbox for `Favourite Hobbies` (Bouldering, Coding, and Gaming).
  - Checkbox to `Select All`.
- `Reset` button
- Textarea (initially blank)

#### 1.2. Actions

The following are events that trigger a render that should be binded to particular actions

- Blur of the `First Name`, `Last Name`, `UNSW Email`, or `Date Enrolled` should trigger a render.
- Changing of the `Major`, or `Favourite Hobbies` should trigger a render.

There are key buttons on the page:

- When the `Select All` checkbox is checked, all three hobbies checkboxes are selected.
  - At any time when all 3 hobbies are selected, the `Select All` checkbox is checked.
  - At any time when one of the checkboxes are deselected, the `Select All` checkbox is unchecked.
- When `selectAll` goes from checked to unchecked, all three checkboxes are unchecked.
- When the `Reset` button is clicked, the `textarea` has all of its text removed (i.e. it becomes blank again), and all of the form elements are reset to their default state.

#### 1.3. Rendering

The "output" refers to what the inner text should be of the textarea at the bottom of the page.

- If they haven't inputted a `First Name`, or the `First Name` entered is invalid, the output should be _"Please input a valid first name"_
- If they have inputted a `First Name`, but haven't inputted a `Last Name` / the `Last Name` is invalid, the output should be _"Please input a valid last name"_
- If they have inputted a `First Name` and `Last Name`, but haven't inputted a `UNSW Email` / the `UNSW Email` is invalid, the output should be _"Please input a valid UNSW email"_
- If they have inputted a `First Name`, `Last Name` and `UNSW Email`, but haven't inputted a `Date Enrolled` / the `Date Enrolled` is invalid, the output should be _"Please input a valid enrolment date"_
- If they have entered the above correctly, the output is _"My name is [First Name] [Last Name] [zID], and I enrolled [days_since_enrolment]. I major in [Major], and [Favourite Hobbies]."_
  - If the `UNSW Email` begins with a lowercase "z" directly followed by 7 numbers and "@unsw.edu.au"
    - [zID] are the characters in the `UNSW Email` before "@unsw.edu.au".
    - [zID] is surrounded by an opening and closing bracket. For e.g. `(z1234567)`
    - `Last Name` and "(zID)" should be separated by a space. For e.g. If `UNSW Email` is `z1234567@unsw.edu.au` then it would be `My name is Hayden Smith (z1234567),`.
  - If the `UNSW Email` begins with the value of `First Name` and `Last Name` connected by a full stop, and directly followed by "@unsw.edu.au".
    - [zID] is empty.
    - There should be no space after `Last Name`. For e.g. `My name is Hayden Smith,`.
  - If the `Date Enrolled` is today,
    - [days_since_enrolment] is _"today"_
  - If the `Date Enrolled` is 1 day ago,
    - [days_since_enrolment] is _"yesterday"_
  - If the `Date Enrolled` is more than 1 day ago,
    - [days_since_enrolment] is _"[X] days ago"_, where X is equal to the number of days between now and the `Date Enrolled` regardless of time of day.
  - If no hobbies are selected, [Favourite Hobbies] is _"I have no favourite hobbies"_
  - If 1 hobby is selected, [Favourite Hobbies] is _"my favourite hobby is [hobby1]"_
  - If 2 hobbies are selected, [Favourite Hobbies] is _"my favourite hobbies are [hobby1], and [hobby2]"_
  - If all hobbies are selected, [Favourite Hobbies] is _"my favourite hobbies are [hobby1], [hobby2], and [hobby3]"_.

### 2. Getting started

This task requires you to modify `src/script.js` and **only** this file. Everything is done in this file. **Do NOT modify the HTML or CSS file**.

### 3. Sample outputs

The following are sample outputs for different valid combinations of value entries into the form.

1. My name is Edison Thomas (z5301234), and I enrolled 100 days ago. I major in Artificial Intelligence, and my favourite hobby is Coding.

2. My name is Kate spade (z5501310), and I enrolled 10 days ago. I major in Computer Networks, and my favourite hobbies are Coding, and Gaming.

3. My name is hayden Smith (z0000001), and I enrolled 2 days ago. I major in Computer Science, and I have no favourite hobbies.

4. My name is eckles web, and I enrolled yesterday. I major in Database Systems, and my favourite hobbies are Bouldering, and Gaming.

5. My name is Kiki Koriko, and I enrolled today. I major in Security Engineering, and my favourite hobbies are Bouldering, Coding, and Gaming.

Ensure that your output in the textarea matches the **spacing, letter casing and wording** for each of the examples provided. Also note that favourite hobbies are listed in order of their checkbox.

Please note: favourite hobbies are listed in order of how we describe them, NOT in the order they are clicked. Regardless of the order they were clicked the output will follow the same pattern.

You need to write Javascript (typically a combination of event listeners and DOM manipulations) that listen for actions described in `1.2` and render the page described in `1.3` in conjunction with any constraints described in `1.1`.
