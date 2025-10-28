import { BACKEND_PORT } from './config.js';
// A helper you may want to use when uploading new images to the server.
import { fileToDataUrl } from './helpers.js';

const API_URL = `http://localhost:${BACKEND_PORT}`;

function showLoginPage() {
  const main = document.querySelector('main');
  main.innerHTML = ''; 

  const title = document.createElement('h2');
  title.textContent = 'Login to Slackr';

  const email = document.createElement('input');
  email.id = 'login-email';
  email.placeholder = 'Email';

  const password = document.createElement('input');
  password.id = 'login-password';
  password.type = 'password';
  password.placeholder = 'Password';

  const button = document.createElement('button');
  button.id = 'login-submit';
  button.textContent = 'Login';

  const message = document.createElement('p');

  main.append(title, email, password, button, message);

 
  button.addEventListener('click', () => {
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (!emailValue || !passwordValue) {
      message.textContent = 'Please fill all fields.';
      return;
    }


    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailValue,
        password: passwordValue,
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
}

function showDashboard() {
  const main = document.querySelector('main');
  main.innerHTML = '<h2>Welcome to Slackr!</h2>';
}

showLoginPage();
