import { BACKEND_PORT } from './config.js';
const API_URL = `http://localhost:${BACKEND_PORT}`;

//----------- 2.1.1. Login form-------------
//When the user isn't logged in, the site shall present a login form 
function showLoginPage() {
  const main = document.querySelector('main');
  main.innerHTML = '';

  //that contains
  //0.login Title
  const title = document.createElement('h2');
  title.textContent = 'Login to Slackr';

  //1.an email field (text) 
  const email = document.createElement('input');
  //[DOMElement with id: login-email]
  email.id = 'login-email';
  email.placeholder = 'Email';
  email.style.display = 'block';

  //2.a password field (password) 
  const password = document.createElement('input');
  //[DOMElement with id: login-password]
  password.id = 'login-password';
  password.type = 'password';
  password.placeholder = 'Password';
  password.style.display = 'block';

  //3.submit button to login 
  const button = document.createElement('button');
  //[DOMElement with id: login-submit]
  button.id = 'login-submit';
  button.textContent = 'Login';
  button.style.display = 'block';

  //4.Register button
  // When the user isn't logged in, the [login for] shall provide a link/button 
  // [DOMElement with id: register-link] that opens the register form.
  const switchToRegister = document.createElement('button');
  switchToRegister.id = 'register-link';
  switchToRegister.textContent = 'Register here';
  switchToRegister.style.display = 'block';

  //5.login error/success message
  const message = document.createElement('p');

  main.append(title, email, password, button, switchToRegister, message);
  
  //-------When the submit button is pressed,---------- 
   button.addEventListener('click', () => {
  //the form data should be sent to POST /auth/login to verify the credentials. 
    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value.trim(),
        password: password.value.trim(),
      }),
    })
      .then((res) => res.json())//response from backend resolved to json
      .then((data) => {
      	// login error
        if (data.error) {
          message.textContent = `${data.error}`;
        } else {//login success
          message.textContent = 'Login successful!';
          // store token into broswer local storage
          localStorage.setItem('token', data.token);
          //Go to Homepage
          //Once a user has registered or logged in, they should arrive on the home page.
          showDashboard();
        }
      })
      //if network error happens
      .catch(() => {
        message.textContent = 'Network error.';
      });
  });

  switchToRegister.addEventListener('click', showRegisterPage);
}

//----------- 2.1.2. Registration form-------------
function showRegisterPage() {
  const main = document.querySelector('main');
  main.innerHTML = '';

  //The register form will contain:

  //0.register title
  const title = document.createElement('h2');
  title.textContent = 'Register an Account';

  //1.an email field (text) 
  const email = document.createElement('input');
  //[DOMElement with id: register-email]
  email.id = 'register-email';
  email.placeholder = 'Email';
  email.style.display = 'block';

  //2.a name field (text) 
  const name = document.createElement('input');
  //[DOMElement with id: register-name]
  name.id = 'register-name';
  name.placeholder = 'Name';
  name.style.display = 'block';

  //3.a password field (password) 
  const password = document.createElement('input');
  //[DOMElement with id: register-password]
  password.id = 'register-password';
  password.type = 'password';
  password.placeholder = 'Password';
  password.style.display = 'block';

  //4.a confirm password field (password) 
  //- not passed to the backend, but an error should be thrown on submit 
  //if it doesn't match the other password [password field]
  const confirm = document.createElement('input');
  //[DOMElement with id: register-password-confirm]
  confirm.id = 'register-password-confirm';
  confirm.type = 'password';
  confirm.placeholder = 'Confirm password';
  confirm.style.display = 'block';

  //5.submit button to register 
  const button = document.createElement('button');
  //[DOMElement with id: register-submit]
  button.id = 'register-submit';
  button.textContent = 'Register';
  button.style.display = 'block';

  const backToLogin = document.createElement('button');
  backToLogin.textContent = 'Back to login';
  backToLogin.style.display = 'block';

  //error popup message
  const message = document.createElement('p');

  main.append(title, email, name, password, confirm, button, backToLogin, message);

  button.addEventListener('click', () => {
  	//When the submit button is pressed, 
  	//if the two passwords don't match the user should receive an error popup.
    if (password.value !== confirm.value) {
      message.textContent = 'Passwords do not match';
      return;
    }
    //If they do match, the form data should be sent to POST /auth/register 
    //to verify the credentials.
    fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value.trim(),
        name: name.value.trim(),
        password: password.value.trim(),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          message.textContent = `${data.error}`;
        } else {
          message.textContent = 'Registration successful! Please log in.';
          setTimeout(showLoginPage, 500); 
        }
      })
      .catch(() => {
        message.textContent = 'Network error.';
      });
  });

  backToLogin.addEventListener('click', showLoginPage);
}


// ------------ 2.1.4 Show dashboard (Home page) -----------------
//Once a user has registered or logged in, they should arrive on the home page. 
function showDashboard() {
  const main = document.querySelector('main');
  main.innerHTML = '';

  // 1.Create dashboard container
  //[DOMElement with id: dashboard-container]
  const dashboard = document.createElement('div');
  dashboard.id = 'dashboard-container';

  // 2.Create logout button
  //For now, the home page will be a blank screen that contains only a "logout" button 
  //visible at all times. [DOMElement with id: logout-button]
  const logoutBtn = document.createElement('button');
  logoutBtn.id = 'logout-button';
  logoutBtn.textContent = 'Logout';

  // ----- Append elements ------
  dashboard.appendChild(logoutBtn);
  main.appendChild(dashboard);

  // ---- Handle logout ----
  //When this logout button is pressed, it removes the token from the state of the website 
  //(e.g. local storage) and then sends the user back to the login screen.
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token'); // remove stored token
    showLoginPage(); // return to login page
  });
}

showLoginPage();
