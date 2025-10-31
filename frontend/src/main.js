import { BACKEND_PORT } from './config.js';
const API_URL = `http://localhost:${BACKEND_PORT}`;

// ================== Milestone 1  - Registration & Login (15%) =========================
// Milestone 1  focuses on the basic user interface to register and log in to the site.

// ---------- 2.1.3 Error Popup ----------
// Whenever the frontend or backend produces an error, there shall be an error popup 
// [DOMElement with id: error-body] on the screen with a message 
// (either a message derived from the backend error response, 
// or one meaningfully created on the frontend).
function showErrorPopup(messageText) {
  // Remove existing popup if any
  const existing = document.getElementById('error-body');
  if (existing) existing.remove();

  // Create popup container
  const popup = document.createElement('div');
  //[DOMElement with id: error-body]
  popup.id = 'error-body';
  popup.style.position = 'fixed';
  popup.style.top = '30%';
  popup.style.left = '50%';
  popup.style.transform = 'translate(-50%, -50%)';
  popup.style.backgroundColor = '#fff';
  popup.style.border = '1px solid #ccc';
  popup.style.padding = '20px';
  popup.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
  popup.style.zIndex = '9999';
  popup.style.borderRadius = '10px';
  popup.style.width = '300px';
  popup.style.textAlign = 'center';

  // Message text
  const message = document.createElement('p');
  message.textContent = messageText;


  // This popup can be closed/removed/deleted by pressing an "x" or "close" button. 
  // Close button
  const close = document.createElement('button');
  // [DOMElement with id: error-close]
  close.id = 'error-close';
  close.textContent = 'X';
  close.style.marginTop = '10px';
  close.style.backgroundColor = '#f44336';
  close.style.color = '#fff';
  close.style.border = 'none';
  close.style.padding = '5px 10px';
  close.style.cursor = 'pointer';

  // ------- Close event ----------
  close.addEventListener('click', () => {
    popup.remove();
  });

  popup.append(message, close);
  document.body.appendChild(popup);
}

//----------- 2.1.1. Login form -------------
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
  
  //-------When the Login button is pressed,---------- 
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
          showErrorPopup(data.error);
        } else {
        //login success
          message.textContent = 'Login successful!';
          // store token&userId into broswer local storage
          localStorage.setItem('token', data.token);
					localStorage.setItem('userId', data.userId);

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

  //-------When the Register button is pressed---------- 
  // Go to Register Form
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

  //5.a submit button to register 
  const button = document.createElement('button');
  //[DOMElement with id: register-submit]
  button.id = 'register-submit';
  button.textContent = 'Register';
  button.style.display = 'block';

  //6.a button to backToLogin Form
  const backToLogin = document.createElement('button');
  backToLogin.textContent = 'Back to login';
  backToLogin.style.display = 'block';

  //7.error popup message
  const message = document.createElement('p');

  main.append(title, email, name, password, confirm, button, backToLogin, message);

  //---------When the Register button is pressed-----------
  button.addEventListener('click', () => {
  	// Check if email, name, or password is empty
		if (
		  !email.value.trim() ||!name.value.trim() ||!password.value.trim() ||
		  email.value.trim() === '' ||name.value.trim() === '' ||password.value.trim() === ''
		) {
		  showErrorPopup('Email, name, and password cannot be empty.');
		  return;
		}

  	// if the two passwords don't match the user should receive an error popup.
    if (password.value !== confirm.value) {
      showErrorPopup('Passwords do not match');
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
          showErrorPopup(data.error);
        } else {
          showErrorPopup('Registration successful! Please log in.');
          setTimeout(showLoginPage, 500); 
        }
      })
      .catch(() => {
        message.textContent = 'Network error.';
      });
  });
  //---------When the backToLogin button is pressed-----------
  //Go back to Login Form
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
  main.appendChild(logoutBtn);
  
 	// 2.4.3 Viewing and editing user's own profile
	//On all logged in screens, there must be a way for the user to view their own profile screen 
	//[DOMElement with id: avatar-label or avatar-image, 
	//depedning on how to display the current user in dashboard page].
  const avatarLabel = document.createElement('span');
  avatarLabel.id = 'avatar-label';
  avatarLabel.textContent = 'My Profile';
  avatarLabel.style.marginLeft = '15px';
  avatarLabel.style.cursor = 'pointer';
  avatarLabel.style.textDecoration = 'underline';
  avatarLabel.style.color = 'blue';
  avatarLabel.addEventListener('click', showOwnProfile);

  main.appendChild(avatarLabel); 
  main.appendChild(dashboard);

  // ---- Handle logout ----
  //When this logout button is pressed, it removes the token from the state of the website 
  //(e.g. local storage) and then sends the user back to the login screen.
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token'); // remove stored token
    showLoginPage(); // return to login page
  });

  // ------------ Load channel list in Homepage -------------
  loadChannelList();
}

// ---------------------------- Main func: Load Login Form ----------------------------
showLoginPage();


// ================== Milestone 2 - Creating and viewing channels (10%) =========================
// Milestone 2 focuses on creating channels, and viewing the basic channel screen layout 
// for a single channel.

// ------------2.2.1 View Channel List------------
// 1.The application should present a list of all [public] channels created. 
// This will be visible on every screen for a logged-in user.
// 2.The user should also be able to see a list of all private channels they have joined. 
// This will be visible on every screen for a logged-in user.
// The two types of channels should be distinguishable visually.
function loadChannelList() {

  const token = localStorage.getItem('token');
  const currentUserId = parseInt(localStorage.getItem('userId')) || null;
  const dashboard = document.getElementById('dashboard-container');

  // 1.Create Sidebar
	let sidebar = document.getElementById('channel-list');
	if (!sidebar) {
	  sidebar = document.createElement('div');
	  sidebar.id = 'channel-list';
	  sidebar.style.width = '250px';
	  sidebar.style.float = 'left';
	  sidebar.style.borderRight = '1px solid #ccc';
	  sidebar.style.padding = '10px';
	  dashboard.appendChild(sidebar);
	}
	sidebar.innerHTML = ''; // Only clean sidebar, not the whole Homepage

  // 2.Sidebar title
  const title = document.createElement('h3');
  title.textContent = 'Channels';
  sidebar.appendChild(title);

  // 3.Container to hold channels
  const listContainer = document.createElement('div');
  sidebar.appendChild(listContainer);

  // ---------Append sidebar into dashboard---------
  dashboard.appendChild(sidebar);

  // --------- Fetch all channels ---------
  fetch(`${API_URL}/channel`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);

			data.channels.forEach(ch => {
			  // Skip private channels the user has NOT joined
			  if (ch.private) {
			    const isCreator = ch.creator === currentUserId;
			    const isMember = Array.isArray(ch.members) && ch.members.includes(currentUserId);
			    
			    if (!isCreator && !isMember) {
			      return;
			    }
			  }

			  //Selecting a channel [DOMElement with class: channel-container] should 
			  //take the user to the single channel screen. 
			  //This single channel screen should show the channel's messages 
			  //and other features (implemented in 2.3).

			  // channel-container
			  const item = document.createElement('div');
			  item.className = 'channel-container';//[DOMElement with class: channel-container]
			  item.textContent = ch.name;

			  // visually distinguish private/public
			  item.style.color = ch.private ? 'red' : 'green';
			  item.style.cursor = 'pointer';
			  item.style.marginBottom = '5px';

			  // when user click channel, Go To 2.2.3 showChannel
			  item.addEventListener('click', () => showChannel(ch.id));
			  listContainer.appendChild(item);
			});
    })
    .catch(() => showErrorPopup('Failed to load channels.'));

  // Users should be able to create a new channel via some kind of form.
	// The trigger [DOMElement with id: create-channel-button] to display 
  // the form [DOMElement with id: create-channel-container] should be accessible 
  // on dashboard screen without any clicks.

  // Add "Create Channel" button in Chanel list
  const createBtn = document.createElement('button');
  createBtn.id = 'create-channel-button';//[DOMElement with id: create-channel-button]
  createBtn.textContent = '+ Create Channel';
  createBtn.style.display = 'block';
  createBtn.style.marginBottom = '10px';
  // --------if the user click '+ Create Channel' button in chanel list
  // Go To 2.2.2 Create a new Channel
  createBtn.addEventListener('click', showCreateChannelForm);
  // show createBtn in sidebar
  sidebar.appendChild(createBtn);

}

// ------------2.2.2 Create a new Channel ------------
// Users should be able to create a new channel via some kind of form.
// Users should be able to enter the 
// 1.name [Input with id: create-channel-name], 
// 2.an optional description [DOMElement with id: create-channel-description], 
// Note: the description should be optional for the user but the backend requires a description.
// 3.public/private channel type [Input with checkbox type and id: create-channel-is-private], 
// 4.and a submit button [DOMElement with id create-channel-submit].
function showCreateChannelForm() {
  const sidebar = document.getElementById('channel-list');

  // Avoid duplicate form
  const existingForm = document.getElementById('create-channel-container');
  if (existingForm) existingForm.remove();

  // 0.Create form container
  const form = document.createElement('div');
  form.id = 'create-channel-container';
  form.style.borderTop = '1px solid #ccc';
  form.style.marginTop = '10px';
  form.style.paddingTop = '10px';

  // 1. Channel Name 
  const nameInput = document.createElement('input');
  nameInput.id = 'create-channel-name';
  nameInput.placeholder = 'Channel Name';
  nameInput.style.display = 'block';

  // 2. Channel Description (optional) 
  const descInput = document.createElement('input');
  descInput.id = 'create-channel-description';
  descInput.placeholder = 'Description (optional)';
  descInput.style.display = 'block';

  // 3. Private Checkbox 
  const privateInput = document.createElement('input');
  privateInput.type = 'checkbox';
  privateInput.id = 'create-channel-is-private';
  const privateLabel = document.createElement('label');
  privateLabel.textContent = 'Private Channel';
  privateLabel.htmlFor = 'create-channel-is-private';
  privateLabel.style.marginLeft = '5px';

  // 4. Submit Button 
  const submitBtn = document.createElement('button');
  submitBtn.id = 'create-channel-submit';
  submitBtn.textContent = 'Create Channel';
  submitBtn.style.display = 'block';
  submitBtn.style.marginTop = '10px';

  // Append form elements
  form.append(nameInput, descInput, privateInput, privateLabel, submitBtn);
  sidebar.appendChild(form);

  // --- Handle Submit ---
  submitBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const desc = descInput.value.trim() || 'No description';  // backend requires it
    const isPrivate = privateInput.checked;
    const token = localStorage.getItem('token');

    // Frontend validation
    if (!name) {
      showErrorPopup('Channel name is required.');
      return;
    }

    // Send POST request to backend
    fetch(`${API_URL}/channel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: name,
        description: desc,
        private: isPrivate,
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          showErrorPopup(data.error);
        } else {
          showErrorPopup('Channel created successfully.');
          loadChannelList(); // Refresh sidebar after creation
        }
      })
      .catch((err) => {
        showErrorPopup('Network error while creating channel: ' + err.message);
      });
  });
}

// -----------2.2.3 Viewing & Editing Channel Details-----------
// When viewing a single channel screen, certain information should be accessible/visible immediately.
// This information [DOMElement with id: channel-details-container] includes 
// 1.the name of the channel, 2.description, 3.public/private setting, 
// 4.creation timestamp (as a time/date not as an ISO string, flexible to whatever you think is user-friendly), 
// 5.and name of the creator of the channel.

function showChannel(channelId) {
  const token = localStorage.getItem('token');
  const dashboard = document.getElementById('dashboard-container');
  const sidebar = document.getElementById('channel-list');

	// Clean dashboard（right side)
 	if (dashboard) {
  	// Keep sidebar always visible
    const sidebarNode = sidebar;
		if (dashboard) {
		  [...dashboard.children].forEach(node => {
		    if (node.id !== 'channel-list') node.remove();
		  });
		}
  }
 
  // Fetch channel info
  fetch(`${API_URL}/channel/${channelId}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(data => {
    		// a.If the user is not a member of the channel, they do not need to see the channel details,
    		// but should be given a way to join the channel.

      const c = data;
			const currentUserId = parseInt(localStorage.getItem('userId')) || null;
			const isMember = Array.isArray(c.members) && c.members.includes(currentUserId);

			if (!isMember) {
			  const joinContainer = document.createElement('div');
			  joinContainer.id = 'join-channel-container';
			  joinContainer.style.padding = '20px';
			  joinContainer.style.border = '1px solid #ccc';
			  joinContainer.style.borderRadius = '8px';
			  joinContainer.style.boxSizing = 'border-box';

			  // Desktop layout
			  if (window.innerWidth >= 600) {
			    joinContainer.style.marginLeft = '280px';
			    joinContainer.style.width = 'calc(100% - 300px)';
			  } else {
			  	//Mobile layout
			    joinContainer.style.marginLeft = '0';
			    joinContainer.style.width = '100%';
			    joinContainer.style.display = 'block';
			    joinContainer.style.marginTop = '20px';
			    joinContainer.style.clear = 'both';
			  }

			  const msg = document.createElement('p');
			  msg.textContent = 'You are not a member of this channel.';

			  const joinBtn = document.createElement('button');
			  joinBtn.textContent = 'Join Channel';
			  joinBtn.style.marginTop = '10px';
			  joinBtn.addEventListener('click', () => {
			    fetch(`${API_URL}/channel/${channelId}/join`, {
			      method: 'POST',
			      headers: { Authorization: `Bearer ${token}` },
			    })
			      .then(res => res.json())
			      .then(result => {
			        if (result.error) return showErrorPopup(result.error);
			        showErrorPopup('You joined this channel successfully.');
			        showChannel(channelId);
			        loadChannelList();
			      })
			      .catch(() => showErrorPopup('Network error while joining channel.'));
			  });

			  joinContainer.append(msg, joinBtn);
			  dashboard.append(joinContainer);

			  return;
			}

      const container = document.createElement('div');
			container.id = 'channel-details-container';
			container.style.padding = '20px';
			container.style.border = '1px solid #ddd';
			container.style.borderRadius = '8px';
			container.style.boxSizing = 'border-box';

			// channel-details layout for desktop & tablet 
			if (window.innerWidth >= 600) {
			  container.style.marginLeft = '280px';
			  container.style.width = 'calc(100% - 300px)'; 
			} else {
			  // channel-details layout for mobile phone
			  container.style.marginLeft = '0';
			  container.style.width = '95%';
			  container.style.display = 'block';
			  container.style.marginTop = '20px';
			  container.style.clear = 'both';
			}

			// a.If the user is not a member of the channel, they do not need to see the channel details, 
      // but should be given a way to join the channel.
			// b.If the user is a member of the channel, 
			// b(1) there should be an option to leave the channel.
			// b(2) Users should be able to edit the channel's name and description in some way. 
			// Channel details can only be edited by users who are in the channel.

      // 1.Channel name 
      const nameLabel = document.createElement('label');
      nameLabel.textContent = 'Channel Name:';
      const nameInput = document.createElement('input');
      nameInput.value = c.name;
      nameInput.style.display = 'block';
      nameInput.style.marginBottom = '10px';
      nameInput.disabled = !isMember; // editable only if user is in channel

      // 2. Channel description 
      const descLabel = document.createElement('label');
      descLabel.textContent = 'Description:';
      const descInput = document.createElement('textarea');
      descInput.value = c.description;
      descInput.style.display = 'block';
      descInput.style.marginBottom = '10px';
      descInput.rows = 3;
      descInput.disabled = !isMember;

      // 3. public/private setting
      const info = document.createElement('p');
      info.textContent = `${c.private ? 'Private' : 'Public'} channel • Created by ${
        c.creator
      } • ${new Date(c.createdAt).toLocaleString()}`;

      // 4. Action button (join/leave)
      const actionBtn = document.createElement('button');
      actionBtn.textContent = isMember ? 'Leave Channel' : 'Join Channel';
      actionBtn.style.marginRight = '10px';

      // 5.Save edit button (only if joined)
      const saveBtn = document.createElement('button');
      saveBtn.textContent = 'Save Changes';
      saveBtn.style.display = isMember ? 'inline-block' : 'none';
      saveBtn.style.backgroundColor = '#4CAF50';
      saveBtn.style.color = 'white';

      // ---------- event for join/leave --------
			actionBtn.addEventListener('click', () => {
			  const willLeave = isMember;
			  const endpoint = willLeave
			    ? `${API_URL}/channel/${channelId}/leave`
			    : `${API_URL}/channel/${channelId}/join`;

			  fetch(endpoint, {
			    method: 'POST',
			    headers: { Authorization: `Bearer ${token}` },
			  })
			    .then(res => res.json())
			    .then(result => {
			      if (result.error) {
			        showErrorPopup(result.error);
			        return Promise.reject('error'); // stop chain
			      }

			      showErrorPopup(
			        willLeave ? 'You have left the channel.' : 'You have joined the channel.'
			      );

			      // Delay 0.5s before refreshing
			      return new Promise(resolve => setTimeout(resolve, 500));
			    })
			    .then(() => {
			      showChannel(channelId);
			      loadChannelList();
			    })
			    .catch(err => {
			      if (err !== 'error') showErrorPopup('Network error while joining/leaving channel.');
			    });
			});

			// ----------- event for editing channel details ------------
			saveBtn.addEventListener('click', () => {
			  const newName = nameInput.value.trim();
			  const newDesc = descInput.value.trim();
			  if (!newName) {
			    showErrorPopup('Channel name cannot be empty.');
			    return;
			  }

			  fetch(`${API_URL}/channel/${channelId}`, {
			    method: 'PUT',
			    headers: {
			      'Content-Type': 'application/json',
			      Authorization: `Bearer ${token}`,
			    },
			    body: JSON.stringify({ name: newName, description: newDesc }),
			  })
			    .then(res => res.json())
			    .then(resp => {
			      if (resp.error) {
			        showErrorPopup(resp.error);
			        return Promise.reject('error'); // stop chain
			      }

			      showErrorPopup('Channel updated successfully.');

			      // simulate delay before refreshing
			      return new Promise(resolve => setTimeout(resolve, 500));
			    })
			    .then(() => {
			      showChannel(channelId);
			      loadChannelList();
			    })
			    .catch(err => {
			      if (err !== 'error') showErrorPopup('Network error while updating channel.');
			    });
			});

      // Append to dashboard
      container.append(
        nameLabel,
        nameInput,
        descLabel,
        descInput,
        info,
        actionBtn,
        saveBtn
      );
      dashboard.append(container);

      // 2.4.1 Inviting users to a channel
      // ----- Invite Button -----
			const inviteBtn = document.createElement('button');
			inviteBtn.id = 'invite-user-button';
			inviteBtn.textContent = 'Invite Users';
			inviteBtn.style.marginTop = '10px';
			inviteBtn.style.background = '#4CAF50';
			inviteBtn.style.color = 'white';
			inviteBtn.style.border = 'none';
			inviteBtn.style.padding = '6px 10px';
			inviteBtn.style.borderRadius = '4px';
			inviteBtn.style.cursor = 'pointer';
			inviteBtn.addEventListener('click', () => showInviteModal(channelId));

			dashboard.appendChild(inviteBtn);

			//2.3.7 Pinning messages
			const pinnedSection = document.createElement('div');
			pinnedSection.id = 'pinned-section';
			pinnedSection.style.background = '#fff7cc';
			pinnedSection.style.padding = '10px';
			pinnedSection.style.borderBottom = '1px solid #ddd';
			pinnedSection.innerHTML = '<strong>Pinned Messages:</strong>';
			dashboard.appendChild(pinnedSection);

			refreshPinnedMessages(channelId);

			// Message section container
			const messageSection = document.createElement('div');
			messageSection.id = 'message-section';
			messageSection.style.marginTop = '20px';
			dashboard.appendChild(messageSection);

			// -------- 2.3.1 Viewing channel messages -----------
			// Load existing messages
			loadMessages(channelId, messageSection);

			// -------- 2.3.3 Sending messages -----------
			// Users can send new messages from the single channel screen via 
			// 1.an input field [Input or Textarea with id: message-input] and 
			// 2.a send button [DOMElement with id: message-send-button] with no click.
			// ====== Message Input Area ======
			const messageForm = document.createElement('div');
			messageForm.id = 'message-form';
			messageForm.style.display = 'flex';
			messageForm.style.gap = '10px';
			messageForm.style.marginTop = '20px';
			messageForm.style.padding = '10px';
			messageForm.style.borderTop = '1px solid #ddd';

			// 1.Input field
			const messageInput = document.createElement('textarea');
			messageInput.id = 'message-input';
			messageInput.placeholder = 'Type your message...';
			messageInput.style.flex = '1';
			messageInput.style.height = '50px';
			messageInput.style.resize = 'none';
			messageInput.style.padding = '8px';
			messageInput.style.borderRadius = '6px';
			messageInput.style.border = '1px solid #ccc';

			// 2.Send button
			const sendBtn = document.createElement('button');
			sendBtn.id = 'message-send-button';
			sendBtn.textContent = 'Send';
			sendBtn.style.padding = '10px 15px';
			sendBtn.style.borderRadius = '6px';
			sendBtn.style.cursor = 'pointer';

			// Handle sending
			sendBtn.addEventListener('click', () => {
			  sendMessage(channelId, messageInput.value, messageInput, messageSection);
			});

			// Append input + button to message form
			messageForm.append(messageInput, sendBtn);

			// Append message form to dashboard (below message section)
			dashboard.appendChild(messageForm);

    })
    .catch(() => showErrorPopup('Failed to load channel details.'));
}

// ================== 2.3. Milestone 3 - Channel messages (18%) ==================
// Milestone 3 focuses on the display and interaction of messages on a single channel screen.

// -------- 2.3.1 Viewing channel messages -----------
// Each message [DOMElement with class: message-container] should display 
// 1.the sender's name and 
// 2.profile photo, and 
// 3.message timestamp (as a time/date not as an ISO string, flexible to whatever you think is user-friendly).
function loadMessages(channelId, container) {
  const token = localStorage.getItem('token');
  fetch(`${API_URL}/message/${channelId}?start=0`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);
      container.innerHTML = ''; 
      // Message should be displayed in reverse-chronolgoical order 
      // (Newest comes to the bottom).
      data.messages.reverse().forEach(msg => renderMessage(msg, container, channelId));
    });
}

function renderMessage(msg, parent, channelId) {
  const container = document.createElement('div');
  container.className = 'message-container';
  container.style.borderBottom = '1px solid #ddd';
  container.style.padding = '8px 0';
  container.style.display = 'flex';
  container.style.alignItems = 'flex-start';
  container.style.gap = '10px';

  // 2.Profile photo 
  const img = document.createElement('img');
  img.className = 'message-avatar';
  img.style.width = '40px';
  img.style.height = '40px';
  img.style.borderRadius = '50%';
  img.style.objectFit = 'cover';

  if (msg.senderImg) {
    img.src = msg.senderImg; 
  } else {
  	//If the user has no profile photo, the frontend should use a default image.
    img.src = 'default-avatar.png'; 
  }

  // --- Content block ---
  const content = document.createElement('div');
  // 1.the sender's name 
  const name = document.createElement('strong');
  name.textContent = msg.sender;

	// 2.4.2 When clicking the sender's name, show their profile
	name.className = 'message-user-name';
	name.style.cursor = 'pointer';
	name.addEventListener('click', () => {
	  // Pass the sender's ID to the profile display function
	  showUserProfile(msg.sender);
	});

  // 3.message timestamp
  const time = document.createElement('span');
  time.textContent = `  •  ${new Date(msg.sentAt).toLocaleString()}`;
  time.style.color = '#777';
  time.style.fontSize = '0.9em';

	// ---- edited indication ----
	if (msg.editedAt) {
	  const edited = document.createElement('span');
	  edited.textContent = ` (last edited ${new Date(msg.editedAt).toLocaleTimeString()})`;
	  edited.style.color = '#999';
	  edited.style.fontSize = '0.8em';
	  time.appendChild(edited);
	}


	// 4.messages 
  const text = document.createElement('p');
  text.textContent = msg.message;
  text.style.margin = '5px 0 0 0';

  content.append(name, time, text);
  container.append(img, content);
  parent.appendChild(container);

	// ---------- 2.3.6 Reacting to messages ----------
	const reactionBar = addReactionBar(msg, channelId);
	content.appendChild(reactionBar);


	// ---- 2.3.7 Pinning messages  ----
	const pinBtn = document.createElement('button');
	pinBtn.className = 'message-pin-button';
	pinBtn.textContent = msg.pinned ? 'Unpin' : 'Pin';
	pinBtn.style.marginLeft = '10px';
	pinBtn.style.background = msg.pinned ? '#ddd' : '#ffe08a';
	pinBtn.style.border = 'none';
  pinBtn.style.borderRadius = '4px';
  pinBtn.style.cursor = 'pointer';

	pinBtn.addEventListener('click', () => handlePinMessage(msg, channelId, pinBtn));
	container.append(pinBtn);

	//const currentUserId = parseInt(localStorage.getItem('userId')); // userId in 2.1.1 login 
	if (String(msg.sender) === String(localStorage.getItem('userId'))) {

	  // ---- 2.3.4 Deleting messages ----
	  // Users can delete their own messages they see displayed from the single channel screen
	  // via a delete button [DOMElement with class: message-delete-button].
	  const deleteBtn = document.createElement('button');
	  deleteBtn.className = 'message-delete-button';
	  deleteBtn.textContent = 'Delete';
	  deleteBtn.style.marginLeft = '10px';
	  deleteBtn.style.background = '#f88';
	  deleteBtn.style.border = 'none';
	  deleteBtn.style.borderRadius = '4px';
	  deleteBtn.style.cursor = 'pointer';
	  // Click delete button
	  deleteBtn.addEventListener('click', () => {
	   deleteMessage(msg.id, channelId, parent);
	  });
	  container.appendChild(deleteBtn);

		// ---- 2.3.5 Editing messages ----
	  // Users can edit their own messages they see displayed from the single channel screen 
	  // via an edit button [DOMElement with class: message-edit-button].
    const editBtn = document.createElement('button');
    editBtn.className = 'message-edit-button';
    editBtn.textContent = 'Edit';
    editBtn.style.marginLeft = '5px';
    editBtn.style.background = '#87CEFA';
	  editBtn.style.border = 'none';
	  editBtn.style.borderRadius = '4px';
	  editBtn.style.cursor = 'pointer';
    editBtn.addEventListener('click', () => {
      editMessage(msg, channelId);
    });
	  container.appendChild(editBtn);

	}

}

// -------- 2.3.3 Sending messages -----------
function sendMessage(channelId, text, messageInput, messageSection) {
  const token = localStorage.getItem('token');

  // The frontend should validate the message so that empty strings or messages 
  // containing only whitespace cannot be sent.
  const trimmed = text.trim();
  if (!trimmed) {
    showErrorPopup('Message cannot be empty.');
    return;
  }

  fetch(`${API_URL}/message/${channelId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message: trimmed }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        showErrorPopup(data.error);
      } else {
        messageInput.value = '';
        loadMessages(channelId, messageSection); // refresh messages
      }
    })
    .catch(() => showErrorPopup('Network error while sending message.'));
}


// ---- 2.3.4 Deleting messages ----
// ---------- Delete Message Helper Function ----------
function deleteMessage(messageId, channelId, messageSection) {
  const token = localStorage.getItem('token');

  if (!confirm('Are you sure you want to delete this message?')) {
    return;
  }

  fetch(`${API_URL}/message/${channelId}/${messageId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        showErrorPopup(data.error);
      } else {
        showErrorPopup('Message deleted successfully.');
        loadMessages(channelId, messageSection);
      }
    })
    .catch(() => showErrorPopup('Network error while deleting message.'));
}

// ---- 2.3.5 Editing messages ----
// Once messages are edited, there should be an 1.indication that they have been edited, 
// as well as the 2.timestamp (as a time/date not as an ISO string, flexible to whatever you think is user-friendly).
// The frontend should 3.validate the message so that a user cannot edit a message to the same existing message.
function editMessage(msg, channelId) {
  const token = localStorage.getItem('token');
  const newContent = prompt('Edit your message:', msg.message);

  // ---3.Validation ---
  if (newContent === null) return; // User canceled
  if (newContent.trim() === '') {
    showErrorPopup('Message cannot be empty.');
    return;
  }
  if (newContent.trim() === msg.message.trim()) {
    showErrorPopup('Message is unchanged.');
    return;
  }

  // --- Send PUT request ---
  fetch(`${API_URL}/message/${channelId}/${msg.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message: newContent.trim() }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);
      //an indication that they have been edited
      showErrorPopup('Message updated successfully.');
      const messageSection = document.getElementById('message-section');
			loadMessages(channelId, messageSection); // refresh message list
      
    })
    .catch(() => showErrorPopup('Network error while editing message.'));
}

// -------- 2.3.6 Reacting to messages ---------------
// Render emoji reaction buttons for a single message
function addReactionBar(msg, channelId) {
  const reactionBar = document.createElement('div');
  reactionBar.style.marginTop = '5px';
  reactionBar.style.display = 'flex';
  reactionBar.style.alignItems = 'center';
  reactionBar.style.gap = '8px';

  // You should provide at least 3 different reactions.
	// Reactions must be UTF-8 emojis.
  const emojis = ['👍', '❤️', '😂'];

  emojis.forEach(emoji => {
    const btn = document.createElement('button');
    btn.textContent = emoji;
    btn.className = 'reaction-button';
    btn.style.border = 'none';
    btn.style.background = 'transparent';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '20px';
    btn.style.opacity = '0.5';

    const userId = parseInt(localStorage.getItem('userId'));
    const reacted = msg.reacts?.some(r => r.user === userId && r.react === emoji);
    if (reacted) btn.style.opacity = '1';

    btn.addEventListener('click', () => handleReactionClick(btn, emoji, msg, channelId));
    reactionBar.appendChild(btn);
  });

  return reactionBar;
}
// -------- 2.3.6 Reacting to messages ---------------
// Reaction Click Logic 
// Users can react and unreact to messages.
// This is reflected on the screen
function handleReactionClick(button, emoji, msg, channelId) {
  const token = localStorage.getItem('token');
  const userId = parseInt(localStorage.getItem('userId'));
  const reacted = msg.reacts?.some(r => r.user === userId && r.react === emoji);

  const endpoint = reacted
    ? `${API_URL}/message/unreact/${channelId}/${msg.id}`
    : `${API_URL}/message/react/${channelId}/${msg.id}`;

  fetch(endpoint, {
    method: 'POST', 
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ react: emoji }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);

      if (reacted) {
        msg.reacts = msg.reacts.filter(r => !(r.user === userId && r.react === emoji));
      } else {
        msg.reacts = [...(msg.reacts || []), { user: userId, react: emoji }];
      }

      const newReacted = msg.reacts.some(r => r.user === userId && r.react === emoji);
      button.style.opacity = newReacted ? '1' : '0.5';

      const messageSection = document.getElementById('message-section');
      loadMessages(channelId, messageSection);
    })
    .catch(() => showErrorPopup('Network error while reacting.'));
}


// ---- 2.3.7 Pinning Messages ----
// Users can pin and unpin messages.
// There should be a way for users to view all the channel's pinned messages at once. 
// If the user is only on the first page of messages, but there is a pinned message on the third page, 
// they should not have to navigate to the third page to see it.
function handlePinMessage(msg, channelId, pinBtn) {
  const token = localStorage.getItem('token');
  const isPinned = msg.pinned === true;

  const endpoint = isPinned
    ? `${API_URL}/message/unpin/${channelId}/${msg.id}`
    : `${API_URL}/message/pin/${channelId}/${msg.id}`;

  fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);

      msg.pinned = !isPinned;
      pinBtn.textContent = msg.pinned ? 'Unpin' : 'Pin';
      pinBtn.style.background = msg.pinned ? '#ddd' : '#ffe08a';

      const pinnedSection = document.getElementById('pinned-section');
      if (pinnedSection) {
        pinnedSection.innerHTML = '<strong>Pinned Messages:</strong>';
      }

			refreshPinnedMessages(channelId);
			setTimeout(() => refreshPinnedMessages(channelId), 300);
    })
    .catch(() => showErrorPopup('Network error while pinning message.'));
}

function refreshPinnedMessages(channelId) {
  const token = localStorage.getItem('token');
  const pinnedSection = document.getElementById('pinned-section');
  if (!pinnedSection) return;

	fetch(`${API_URL}/message/${channelId}?start=0`, {
	  method: 'GET',
	  headers: { Authorization: `Bearer ${token}` },
	})
    .then(res => res.json())
    .then(data => {
      if (data.error) return;

      const pinnedMessages = data.messages.filter(msg => msg.pinned);
      pinnedSection.innerHTML = '<strong>Pinned Messages:</strong><br>';
      if (pinnedMessages.length === 0) {
        pinnedSection.innerHTML += '<p>No pinned messages.</p>';
        return;
      }

      pinnedMessages.forEach(msg => {
        const pinDiv = document.createElement('div');
        pinDiv.textContent = `${msg.sender}: ${msg.message}`;
        pinDiv.style.padding = '4px 0';
        pinnedSection.appendChild(pinDiv);
      });
    })
    .catch(() => showErrorPopup('Network error while loading pinned messages.'));
}


// ================== 2.4. Milestone 4 - Multi-user interactivity (10%) ================== 
// Milestone 4 focuses on the interactions that come from having multiple users in the system.


// ---------------- 2.4.1 Inviting users to a channel -----------------------
// Users should be able to show a modal form [DOMElement with id: channel-invite-container] 
// via an invite button [DOMElement with id: invite-user-button] to add other users to a channel from a modal.
// Users are visually identified by their name [DOMElement with class: invite-member-name].
// List should be showing users who doesn't joined the channel yet.
// Users should be able to select multiple users to add at the same time via a checkbox 
// [Input with checkbox type and class: invite-member-checkbox].
// When selecting the user(s), they must be displayed in alphabetical order of their name.
// There should be a button in the modal to submit the invitation 
// [DOMElement with id: invite-submit-button].
function showInviteModal(channelId) {
  const token = localStorage.getItem('token');

  // Remove any existing invite modal before creating a new one
  const existing = document.getElementById('channel-invite-container');
  if (existing) existing.remove();

  //  0.Create the modal container 
  const modal = document.createElement('div');
  modal.id = 'channel-invite-container';
  modal.style.position = 'fixed';
  modal.style.top = '50%';
  modal.style.left = '50%';
  modal.style.transform = 'translate(-50%, -50%)';
  modal.style.background = '#fff';
  modal.style.border = '1px solid #ccc';
  modal.style.borderRadius = '8px';
  modal.style.padding = '20px';
  modal.style.width = '300px';
  modal.style.zIndex = '9999';

  // Responsive: move modal to bottom on small screens
	if (window.innerWidth < 600) {
	  modal.style.top = 'auto';
	  modal.style.bottom = '10px';
	  modal.style.left = '50%';
	  modal.style.transform = 'translateX(-50%)';
	  modal.style.width = '90%';
	  modal.style.maxHeight = '70vh';
	  modal.style.overflowY = 'auto';
	}

  //  Modal title 
  const title = document.createElement('h3');
  title.textContent = 'Invite Users';
  modal.appendChild(title);

  //  Container for user list 
  const userList = document.createElement('div');
  modal.appendChild(userList);

  //  1: Fetch all users 
  fetch(`${API_URL}/user`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => {
      //console.log('GET /user status:', res.status);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return res.json();
    })
    .then(allUsers => {
      //console.log(' All users:', allUsers);

      // 2: Fetch channel info to get current member IDs 
      return fetch(`${API_URL}/channel/${channelId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(r => {
          //console.log('GET /channel status:', r.status);
          if (!r.ok) throw new Error(`Channel fetch failed ${r.status}`);
          return r.json();
        })
        .then(chData => {
          //console.log(' Channel data:', chData);

          // Convert users list to a clean array
          const usersArray = Array.isArray(allUsers.users)
            ? allUsers.users
            : Object.entries(allUsers.users).map(([id, info]) => ({
                id: parseInt(id),
                name: info.name,
                email: info.email
              }));

          //  Get member IDs (compatible with array/object format) 
          const memberIds = Array.isArray(chData.members)
            ? chData.members.map(m => {
                if (typeof m === 'object' && m.id) return parseInt(m.id);
                return parseInt(m);
              })
            : [];
          //console.log(' Member IDs:', memberIds);

          //  Filter users: exclude current user and existing members 
          const currentUserId = parseInt(localStorage.getItem('userId'));
          const notMembers = usersArray.filter(u => {
            return (
              u &&
              u.id &&
              u.id !== currentUserId &&
              !memberIds.includes(u.id)
            );
          });

          //  Sort alphabetically (NULL_NAME fallback) 
          notMembers.sort((a, b) => {
            const nameA = (a.name || 'NULL_NAME').toLowerCase();
            const nameB = (b.name || 'NULL_NAME').toLowerCase();
            return nameA.localeCompare(nameB);
          });

          //  If no available users 
          if (notMembers.length === 0) {
            userList.textContent = 'No users available to invite.';
            return;
          }

          //  Render the list of users 
          notMembers.forEach(u => {
            if (!u || !u.id) return; // Skip invalid entries

            const row = document.createElement('div');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'invite-member-checkbox';
            checkbox.value = u.id;

            const label = document.createElement('label');
            label.className = 'invite-member-name';
            label.textContent =
              (u.name && u.name.trim()) ? u.name.trim() :
              (u.email && u.email.trim()) ? u.email.trim() :
              `NULL_NAME_${u.id}`;
            label.style.marginLeft = '8px';

            row.append(checkbox, label);
            userList.appendChild(row);
          });
        });
    })
    .catch(err => {
      //console.error(' Failed to load user list:', err);
      showErrorPopup('Failed to load user list.');
    });

  //  Submit button 
  const submit = document.createElement('button');
  submit.id = 'invite-submit-button';
  submit.textContent = 'Send Invites';
  submit.style.marginTop = '10px';
  submit.addEventListener('click', () => {
    // Collect all selected user IDs
    const selected = [...document.querySelectorAll('.invite-member-checkbox:checked')]
      .map(cb => cb.value);
    if (selected.length === 0) return showErrorPopup('Select at least one user.');

    // Send all invitations in parallel
    Promise.all(
      selected.map(uid =>
        fetch(`${API_URL}/channel/${channelId}/invite`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ userId: parseInt(uid) }),
        }).then(res => res.json())
      )
    ).then(() => {
      showErrorPopup('Invitations sent successfully!');
      modal.remove();
      showChannel(channelId); // Refresh channel view after inviting
    });
  });

  // Close button 
  const close = document.createElement('button');
  close.textContent = 'Close';
  close.style.marginLeft = '10px';
  close.addEventListener('click', () => modal.remove());

  //  Add buttons and render modal 
  modal.append(submit, close);
  document.body.appendChild(modal);
}

// -------- 2.4.2 View User Profile --------
// When clicking on a user's name in a message, show their profile info.
function showUserProfile(userId) {
  const token = localStorage.getItem('token');

  // Remove any existing profile container
  const existing = document.getElementById('profile-container');
  if (existing) existing.remove();

  // Create profile container
  const container = document.createElement('div');
  container.id = 'profile-container';
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%, -50%)';
  container.style.background = '#fff';
  container.style.border = '1px solid #ccc';
  container.style.borderRadius = '8px';
  container.style.padding = '20px';
  container.style.width = '300px';
  container.style.zIndex = '9999';
  container.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';

  const title = document.createElement('h3');
  title.textContent = 'User Profile';
  container.appendChild(title);

  // Fetch user info
  fetch(`${API_URL}/user/${userId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);

      // Create profile elements
      const img = document.createElement('img');
      img.id = 'profile-image';
      img.src = data.image || 'default-avatar.png'; // default fallback
      img.style.width = '80px';
      img.style.height = '80px';
      img.style.borderRadius = '50%';
      img.style.display = 'block';
      img.style.margin = '10px auto';

      const name = document.createElement('p');
      name.id = 'profile-name';
      name.textContent = `Name: ${data.name || 'No name provided'}`;

      const email = document.createElement('p');
      email.id = 'profile-email';
      email.textContent = `Email: ${data.email || 'No email provided'}`;

      const bio = document.createElement('p');
      bio.id = 'profile-bio';
      bio.textContent = `Bio: ${data.bio || 'No bio yet.'}`;

      container.append(img, name, email, bio);
    })
    .catch(() => showErrorPopup('Failed to load user profile.'));

  // Close button
  const close = document.createElement('button');
  close.textContent = 'Close';
  close.style.marginTop = '10px';
  close.addEventListener('click', () => container.remove());
  container.appendChild(close);

  document.body.appendChild(container);
}

function showOwnProfile() {
  const token = localStorage.getItem('token');
  const userId = parseInt(localStorage.getItem('userId'));
  const existing = document.getElementById('own-profile-container');
  if (existing) existing.remove();

  // Profile container
  const container = document.createElement('div');
  container.id = 'own-profile-container';
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%, -50%)';
  container.style.background = '#fff';
  container.style.border = '1px solid #ccc';
  container.style.borderRadius = '8px';
  container.style.padding = '20px';
  container.style.width = '350px';
  container.style.zIndex = '9999';
  container.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';

  const title = document.createElement('h3');
  title.textContent = 'My Profile';
  container.appendChild(title);

  // Fetch own user info
  fetch(`${API_URL}/user/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) return showErrorPopup(data.error);

      // Avatar
      const avatar = document.createElement('img');
      avatar.id = 'profile-image';
      avatar.src = data.image || 'default-avatar.png';
      avatar.style.width = '100px';
      avatar.style.height = '100px';
      avatar.style.borderRadius = '50%';
      avatar.style.display = 'block';
      avatar.style.margin = '10px auto';
      container.appendChild(avatar);

      // Upload new photo
      const upload = document.createElement('input');
      upload.type = 'file';
      upload.accept = 'image/*';
      upload.id = 'profile-upload';
      upload.style.display = 'block';
      upload.style.margin = '10px auto';
      container.appendChild(upload);

      // Name
      const name = document.createElement('input');
      name.id = 'profile-name';
      name.value = data.name || '';
      name.placeholder = 'Name';
      name.style.display = 'block';
      name.style.marginBottom = '8px';

      // Email
      const email = document.createElement('input');
      email.id = 'profile-email';
      email.value = data.email || '';
      email.placeholder = 'Email';
      email.style.display = 'block';
      email.style.marginBottom = '8px';

      // Bio
      const bio = document.createElement('textarea');
      bio.id = 'profile-bio';
      bio.value = data.bio || '';
      bio.placeholder = 'Bio';
      bio.style.display = 'block';
      bio.style.marginBottom = '8px';

      // Password (new password only)
      const password = document.createElement('input');
      password.id = 'profile-password';
      password.type = 'password';
      password.placeholder = 'New Password';
      password.style.display = 'block';

      // Toggle visibility
      const toggle = document.createElement('button');
      toggle.textContent = 'Show';
      toggle.style.marginTop = '5px';
      toggle.addEventListener('click', () => {
        if (password.type === 'password') {
          password.type = 'text';
          toggle.textContent = 'Hide';
        } else {
          password.type = 'password';
          toggle.textContent = 'Show';
        }
      });

      // Save button
      const save = document.createElement('button');
      save.textContent = 'Save Changes';
      save.style.display = 'block';
      save.style.marginTop = '10px';
      save.style.background = '#4CAF50';
      save.style.color = 'white';
      save.style.border = 'none';
      save.style.padding = '6px 10px';
      save.style.borderRadius = '4px';
      save.style.cursor = 'pointer';

      // Close button
      const close = document.createElement('button');
      close.textContent = 'Close';
      save.style.display = 'block';
      save.style.marginTop = '10px';
      close.addEventListener('click', () => container.remove());

      // Handle save
      save.addEventListener('click', () => {
        const formData = {
          name: name.value.trim(),
          email: email.value.trim(),
          bio: bio.value.trim(),
        };
        if (password.value.trim()) formData.password = password.value.trim();

        fetch(`${API_URL}/user`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        })
          .then(res => res.json())
          .then(resp => {
            if (resp.error) return showErrorPopup(resp.error);
            showErrorPopup('Profile updated successfully!');
          })
          .catch(() => showErrorPopup('Network error while updating profile.'));

        // Upload image if selected
        if (upload.files[0]) {
          const reader = new FileReader();
          reader.onloadend = () => {
            fetch(`${API_URL}/user`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ image: reader.result }),
            })
              .then(r => r.json())
              .then(() => showErrorPopup('Profile photo updated!'));
          };
          reader.readAsDataURL(upload.files[0]);
        }
      });

      container.append(name, email, bio, password, toggle, save, close);
    })
    .catch(() => showErrorPopup('Failed to load your profile.'));

  document.body.appendChild(container);
}


// ================== 2.5. Milestone 5 - Photos in channels (7%) ==================

// -------- 2.5.1 Sending photos in channels --------
function addImageUploadFeature(channelId, messageSection) {
  const messageForm = document.getElementById('message-form');
  if (!messageForm) return;

  // No repetitive adding
  if (document.getElementById('message-image-button')) return;

  // Create upload input
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.id = 'message-image-input';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none'; // hidden input

  // Create upload button
  const uploadBtn = document.createElement('button');
  uploadBtn.id = 'message-image-button';
  uploadBtn.textContent = 'Select Picture';
  uploadBtn.title = 'Upload Image';
  uploadBtn.style.padding = '10px 15px';
  uploadBtn.style.borderRadius = '6px';
  uploadBtn.style.cursor = 'pointer';

  // Add to form (before send button)
  const sendBtn = document.getElementById('message-send-button');
  messageForm.insertBefore(uploadBtn, sendBtn);
  messageForm.appendChild(fileInput);

  // Click upload button triggers file input
  uploadBtn.addEventListener('click', () => fileInput.click());

  // When user selects an image
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result;
      sendImageMessage(channelId, base64, messageSection);
      fileInput.value = ''; // reset input
    };
    reader.readAsDataURL(file);
  });
}

// Helper: Send image message
function sendImageMessage(channelId, base64Image, messageSection) {
  const token = localStorage.getItem('token');

  fetch(`${API_URL}/message/${channelId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ image: base64Image }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        showErrorPopup(data.error);
      } else {
        showErrorPopup('Image sent successfully!');
        loadMessages(channelId, messageSection);
      }
    })
    .catch(() => showErrorPopup('Network error while sending image.'));
}

// -------- 2.5.2 Viewing photos in channels --------
function enableImagePreview() {
  const images = document.querySelectorAll('.message-image');
  if (!images.length) return;

  const allImages = Array.from(images).map(img => img.src);
  let currentIndex = 0;

  // Create modal
  const modal = document.createElement('div');
  modal.id = 'image-preview-modal';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.background = 'rgba(0,0,0,0.8)';
  modal.style.display = 'flex';
  modal.style.justifyContent = 'center';
  modal.style.alignItems = 'center';
  modal.style.zIndex = '10000';

  const img = document.createElement('img');
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  modal.appendChild(img);

  const left = document.createElement('button');
  left.textContent = '◀';
  left.style.position = 'absolute';
  left.style.left = '5%';
  left.style.fontSize = '30px';
  left.style.background = 'transparent';
  left.style.color = '#fff';
  left.style.border = 'none';
  left.style.cursor = 'pointer';
  modal.appendChild(left);

  const right = document.createElement('button');
  right.textContent = '▶';
  right.style.position = 'absolute';
  right.style.right = '5%';
  right.style.fontSize = '30px';
  right.style.background = 'transparent';
  right.style.color = '#fff';
  right.style.border = 'none';
  right.style.cursor = 'pointer';
  modal.appendChild(right);

  const close = document.createElement('button');
  close.textContent = '✖';
  close.style.position = 'absolute';
  close.style.top = '5%';
  close.style.right = '5%';
  close.style.fontSize = '25px';
  close.style.background = 'transparent';
  close.style.color = '#fff';
  close.style.border = 'none';
  close.style.cursor = 'pointer';
  modal.appendChild(close);

  function updateImage() {
    img.src = allImages[currentIndex];
  }

  left.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    updateImage();
  });

  right.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % allImages.length;
    updateImage();
  });

  close.addEventListener('click', () => modal.remove());

  // Bind click event to all thumbnails
  images.forEach((image, idx) => {
    image.style.cursor = 'pointer';
    image.addEventListener('click', () => {
      currentIndex = idx;
      updateImage();
      document.body.appendChild(modal);
    });
  });
}

// Modify renderMessage to support images (replace text display section)
const originalRenderMessage = renderMessage;
renderMessage = function (msg, parent, channelId) {
  const container = document.createElement('div');
  container.className = 'message-container';
  container.style.borderBottom = '1px solid #ddd';
  container.style.padding = '8px 0';
  container.style.display = 'flex';
  container.style.alignItems = 'flex-start';
  container.style.gap = '10px';

  // Avatar
  const img = document.createElement('img');
  img.className = 'message-avatar';
  img.style.width = '40px';
  img.style.height = '40px';
  img.style.borderRadius = '50%';
  img.style.objectFit = 'cover';
  img.src = msg.senderImg || 'default-avatar.png';
  container.appendChild(img);

  // Content
  const content = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = msg.sender;
  const time = document.createElement('span');
  time.textContent = `  •  ${new Date(msg.sentAt).toLocaleString()}`;
  time.style.color = '#777';
  time.style.fontSize = '0.9em';
  content.append(name, time);

  if (msg.image) {
  	const br = document.createElement('br');  
  	content.appendChild(br);

    const image = document.createElement('img');
    image.src = msg.image;
    image.className = 'message-image';
    image.style.maxWidth = '200px';
    image.style.maxHeight = '200px';
    image.style.marginTop = '10px';
    image.style.borderRadius = '8px';
    image.style.display = 'block';
    image.style.cursor = 'pointer';
    content.appendChild(image);
  } else if (msg.message) {
    const text = document.createElement('p');
    text.textContent = msg.message;
    text.style.margin = '5px 0 0 0';
    content.appendChild(text);
  }

  container.appendChild(content);
  parent.appendChild(container);

  // After rendering all messages, re-enable image preview
  setTimeout(enableImagePreview, 100);
};

// Modify showChannel() to call addImageUploadFeature()
const originalShowChannel = showChannel;
showChannel = function (channelId) {
  originalShowChannel(channelId);
  let checkInterval = setInterval(() => {
    const messageSection = document.getElementById('message-section');
    if (messageSection) {
      addImageUploadFeature(channelId, messageSection);
      clearInterval(checkInterval);
    }
  }, 50);
};

// ================== 2.6. Milestone 6 - Challenge components (5%)  ==================
// --------------- 2.6.1 - Infinite Scroll ---------------- 
function enableInfiniteScroll(channelId, messageSection) {
  let isLoading = false;
  let loadedCount = 20; 

  messageSection.addEventListener('scroll', () => {
    if (messageSection.scrollTop < 50 && !isLoading) {
      isLoading = true;

      const loader = document.createElement('p');
      loader.textContent = 'Loading more messages...';
      loader.style.textAlign = 'center';
      loader.style.color = '#555';
      messageSection.prepend(loader);

      const token = localStorage.getItem('token');
      fetch(`${API_URL}/message/${channelId}?start=${loadedCount}&end=${loadedCount + 20}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(data => {
          loader.remove();
          if (data.error) return showErrorPopup(data.error);
          if (!data.messages || !data.messages.length) {
            const endMsg = document.createElement('p');
            endMsg.textContent = 'No more messages.';
            endMsg.style.textAlign = 'center';
            messageSection.prepend(endMsg);
            return;
          }

          data.messages.reverse().forEach(msg => {
            renderMessage(msg, messageSection, channelId);
          });

          loadedCount += data.messages.length;
          isLoading = false;
        })
        .catch(() => {
          loader.textContent = 'Load failed. Try again.';
          isLoading = false;
        });
    }
  });
}

// --------------- 2.6.2 - Push Notifications --------------- 
let pollingTimer = null;  

function startMessagePolling(channelId, messageSection) {
  
  if (pollingTimer) {
    clearInterval(pollingTimer);
    pollingTimer = null;
  }

  pollingTimer = setInterval(() => {
    const token = localStorage.getItem('token');
    const currentUserId = parseInt(localStorage.getItem('userId'));

    fetch(`${API_URL}/message/${channelId}?start=0&end=1`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (!data.messages || !data.messages.length) return;
        const latest = data.messages[0];

        if (!lastMessageTime) {
          lastMessageTime = latest.sentAt;
          return;
        }

        if (latest.sentAt !== lastMessageTime && latest.sender !== currentUserId) {
          const note = document.createElement('div');
          note.textContent = 'New message received!';
          note.style.position = 'fixed';
          note.style.bottom = '20px';
          note.style.right = '20px';
          note.style.background = '#ffe08a';
          note.style.padding = '10px 15px';
          note.style.borderRadius = '8px';
          note.style.boxShadow = '0 0 5px rgba(0,0,0,0.2)';
          note.style.zIndex = '9999';
          document.body.appendChild(note);
          setTimeout(() => note.remove(), 2500);

          loadMessages(channelId, messageSection);
        }

        lastMessageTime = latest.sentAt;
      })
      .catch(() => {});
  }, 5000);
}

// Wrap showChannel to attach both features
const originalShowChannelV6 = showChannel;
showChannel = function (channelId) {
  originalShowChannelV6(channelId);
  setTimeout(() => {
    const messageSection = document.getElementById('message-section');
    if (messageSection) { 
      enableInfiniteScroll(channelId, messageSection);
      startMessagePolling(channelId, messageSection);
    }
  }, 800);
};
