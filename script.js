const form = document.querySelector('#login-form');
const password = document.querySelector('#password');
const toggle = document.querySelector('.password-toggle');
const message = document.querySelector('#form-message');

if (toggle && password) {
  toggle.addEventListener('click', () => {
    const showing = password.type === 'text';
    password.type = showing ? 'password' : 'text';
    toggle.textContent = showing ? 'Show' : 'Hide';
    toggle.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    toggle.setAttribute('aria-pressed', String(!showing));
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    // The form UI is ready, but server-side PHP authentication still needs to be connected.
    event.preventDefault();
    if (!form.reportValidity()) return;
    message.textContent = 'Login form is ready. Connect the PHP authentication endpoint to sign in.';
  });
}

document.querySelectorAll('[data-notice]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    message.textContent = link.dataset.notice;
  });
});
