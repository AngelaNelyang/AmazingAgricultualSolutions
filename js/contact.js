/**
 * Amazing Agricultural Solutions — Contact Form Validation
 * Vanilla JS validation with success / error states.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    const successBanner = form.querySelector('.form-success-banner');
    const errorBanner = form.querySelector('.form-error-banner');

    const fields = {
      name: form.querySelector('#name'),
      email: form.querySelector('#email'),
      phone: form.querySelector('#phone'),
      subject: form.querySelector('#subject'),
      message: form.querySelector('#message'),
    };

    const validators = {
      name: (v) => v.trim().length >= 2,
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      phone: (v) => v.trim() === '' || /^[0-9+\s()-]{7,}$/.test(v.trim()),
      subject: (v) => v.trim().length >= 2,
      message: (v) => v.trim().length >= 10,
    };

    const errorKeys = {
      name: 'contact.form.error.name',
      email: 'contact.form.error.email',
      subject: 'contact.form.error.subject',
      message: 'contact.form.error.message',
    };

    function showError(input, key) {
      input.classList.add('error');
      input.classList.remove('success');
      const msgEl = input.parentElement.querySelector('.form-error-msg');
      if (msgEl) {
        const dict = window.AAS_TRANSLATIONS[document.documentElement.lang] || window.AAS_TRANSLATIONS.en;
        msgEl.textContent = dict[key] || 'Error';
        msgEl.classList.add('show');
      }
    }

    function showSuccess(input) {
      input.classList.remove('error');
      input.classList.add('success');
      const msgEl = input.parentElement.querySelector('.form-error-msg');
      if (msgEl) msgEl.classList.remove('show');
    }

    function validateField(name) {
      const input = fields[name];
      if (!input) return true;
      const valid = validators[name](input.value);
      if (valid) {
        showSuccess(input);
      } else if (errorKeys[name]) {
        showError(input, errorKeys[name]);
      }
      return valid;
    }

    // Real-time validation on blur
    Object.keys(fields).forEach((name) => {
      const input = fields[name];
      if (!input) return;
      input.addEventListener('blur', () => validateField(name));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) validateField(name);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let allValid = true;
      ['name', 'email', 'subject', 'message'].forEach((name) => {
        if (!validateField(name)) allValid = false;
      });
      // Phone is optional but validate format if provided
      if (fields.phone && fields.phone.value.trim() && !validators.phone(fields.phone.value)) {
        showError(fields.phone, 'contact.form.error.email');
        allValid = false;
      }

      if (allValid) {
        successBanner?.classList.add('show');
        errorBanner?.classList.remove('show');
        form.reset();
        Object.values(fields).forEach((input) => {
          input?.classList.remove('success', 'error');
        });
        setTimeout(() => successBanner?.classList.remove('show'), 6000);
      } else {
        errorBanner?.classList.add('show');
        successBanner?.classList.remove('show');
        setTimeout(() => errorBanner?.classList.remove('show'), 5000);
      }
    });
  });
})();
