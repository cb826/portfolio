var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var phoneRegex = /^\+?[\d\s\-]{7,15}$/;

function showError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + '-error');
  if (field) field.classList.add('invalid');
  if (error) {
    error.textContent = message;
    error.classList.add('show');
  }
}

function clearError(fieldId) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + '-error');
  if (field) {
    field.classList.remove('invalid');
    field.classList.remove('valid');
  }
  if (error) {
    error.textContent = '';
    error.classList.remove('show');
  }
}

function markValid(fieldId) {
  var field = document.getElementById(fieldId);
  if (field) {
    field.classList.remove('invalid');
    field.classList.add('valid');
  }
}

function validateForm() {
  var valid = true;
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var message = document.getElementById('message').value.trim();

  ['name', 'email', 'phone', 'message'].forEach(clearError);

  if (!name) {
    showError('name', 'Please enter your full name.');
    valid = false;
  } else {
    markValid('name');
  }

  if (!email) {
    showError('email', 'Please enter your email address.');
    valid = false;
  } else if (!emailRegex.test(email)) {
    showError('email', 'Please enter a valid email (e.g. you@example.com).');
    valid = false;
  } else {
    markValid('email');
  }

  if (!phone) {
    showError('phone', 'Please enter your phone number.');
    valid = false;
  } else if (!phoneRegex.test(phone)) {
    showError('phone', 'Digits only — e.g. +234 801 234 5678.');
    valid = false;
  } else {
    markValid('phone');
  }

  if (!message) {
    showError('message', 'Please write a message before submitting.');
    valid = false;
  } else {
    markValid('message');
  }

  return valid;
}

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contact-form');
  var successMsg = document.getElementById('form-success');
  if (!form) return;

  ['name', 'email', 'phone', 'message'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;

    el.addEventListener('input', function () {
      clearError(id);
    });

    el.addEventListener('blur', function () {
      var value = el.value.trim();
      if (!value) return;
      if (id === 'name' || id === 'message') markValid(id);
      if (id === 'email') {
        if (emailRegex.test(value)) markValid(id);
        else showError('email', 'Please enter a valid email (e.g. you@example.com).');
      }
      if (id === 'phone') {
        if (phoneRegex.test(value)) markValid(id);
        else showError('phone', 'Digits only — e.g. +234 801 234 5678.');
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (successMsg) successMsg.classList.remove('show');

    if (!validateForm()) {
      var firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (successMsg) successMsg.classList.add('show');
    form.reset();
    ['name', 'email', 'phone', 'message'].forEach(clearError);
    if (successMsg) successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
