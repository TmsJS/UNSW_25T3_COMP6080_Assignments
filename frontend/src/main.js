import { BACKEND_PORT } from './config.js';
const API_URL = `http://localhost:${BACKEND_PORT}`;


function showLoginPage() {
  const main = document.querySelector('main');
  main.innerHTML = '';

  const title = document.createElement('h2');
  title.textContent = 'Login to Slackr';

  const email = document.createElement('input');
  email.id = 'login-email';
  email.placeholder = 'Email';
  email.style.display = 'block';

  const password = document.createElement('input');
  password.id = 'login-password';
  password.type = 'password';
  password.placeholder = 'Password';
  password.style.display = 'block';

  const button = document.createElement('button');
  button.id = 'login-submit';
  button.textContent = 'Login';
  button.style.display = 'block';

  const switchToRegister = document.createElement('button');
  switchToRegister.id = 'register-link';
  switchToRegister.textContent = 'Register here';
  switchToRegister.style.display = 'block';

  const message = document.createElement('p');

  main.append(title, email, password, button, switchToRegister, message);

   button.addEventListener('click', () => {
    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value.trim(),
        password: password.value.trim(),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          message.textContent = `${data.error}`;
        } else {
          message.textContent = 'Login successful!';
          localStorage.setItem('token', data.token);
          showDashboard();
        }
      })
      .catch(() => {
        message.textContent = 'Network error.';
      });
  });

  switchToRegister.addEventListener('click', showRegisterPage);
}

function showRegisterPage() {
  const main = document.querySelector('main');
  main.innerHTML = '';

  const title = document.createElement('h2');
  title.textContent = 'Register an Account';

  const email = document.createElement('input');
  email.id = 'register-email';
  email.placeholder = 'Email';
  email.style.display = 'block';

  const name = document.createElement('input');
  name.id = 'register-name';
  name.placeholder = 'Name';
  name.style.display = 'block';

  const password = document.createElement('input');
  password.id = 'register-password';
  password.type = 'password';
  password.placeholder = 'Password';
  password.style.display = 'block';

  const confirm = document.createElement('input');
  confirm.id = 'register-password-confirm';
  confirm.type = 'password';
  confirm.placeholder = 'Confirm password';
  confirm.style.display = 'block';

  const button = document.createElement('button');
  button.id = 'register-submit';
  button.textContent = 'Register';
  button.style.display = 'block';

  const backToLogin = document.createElement('button');
  backToLogin.textContent = 'Back to login';
  backToLogin.style.display = 'block';

  const message = document.createElement('p');

  main.append(title, email, name, password, confirm, button, backToLogin, message);

  button.addEventListener('click', () => {
    if (password.value !== confirm.value) {
      message.textContent = 'Passwords do not match';
      return;
    }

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

function showDashboard() {
  const main = document.querySelector('main');
  main.innerHTML = '<h2>Welcome to Slackr!</h2><button id="logout-button">Logout</button>';

  document.querySelector('#logout-button').addEventListener('click', () => {
    localStorage.removeItem('token');
    showLoginPage();
  });
}

showLoginPage();
