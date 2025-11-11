    const form = document.getElementById('myForm');
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const phone = document.getElementById('phone');
    const age = document.getElementById('age');
    const submitBtn = document.getElementById('submitBtn');
    const togglePassword = document.getElementById('togglePassword');
    const usernameCounter = document.getElementById('usernameCounter');

    const validators = {
      username: val => /^[a-zA-Z0-9_]{3,15}$/.test(val),
      password: val => val.length >= 8,
      confirmPassword: val => val === password.value && val !== '',
      phone: val => val === '' || /^\d{11}$/.test(val),
      age: val => val >= 18 && val <= 100
    };

    const messages = {
      username: "3–15 chars, letters/numbers/_ only",
      password: "Minimum 8 characters",
      confirmPassword: "Passwords must match",
      phone: "Phone must be 11 digits or empty",
      age: "Age must be between 18 and 100"
    };

    form.addEventListener('input', e => {
      const field = e.target.id;
      if (validators[field]) validateField(field);
      checkFormValidity();

      if (field === 'username') {
        usernameCounter.textContent = `${username.value.length}/15`;
      }
    });

    togglePassword.addEventListener('click', () => {
      const type = password.type === 'password' ? 'text' : 'password';
      password.type = type;
      confirmPassword.type = type;
      togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
    });

    function validateField(field) {
      const input = document.getElementById(field);
      const parent = input.parentElement;
      const valid = validators[field](input.value);
      const message = messages[field];

      if (!valid) {
        parent.classList.add('error');
        parent.classList.remove('success');
        parent.querySelector('small').textContent = message;
      } else {
        parent.classList.remove('error');
        parent.classList.add('success');
        parent.querySelector('small').textContent = '';
      }
    }

    function checkFormValidity() {
      const allValid = Object.keys(validators).every(f => validators[f](document.getElementById(f).value));
      submitBtn.disabled = !allValid;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      alert("Form submitted successfully!");
      form.reset();
      document.querySelectorAll('.form-control').forEach(fc => fc.classList.remove('success'));
      usernameCounter.textContent = "0/15";
      submitBtn.disabled = true;
    });