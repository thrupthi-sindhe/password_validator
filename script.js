const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const validateBtn = document.getElementById('validateBtn');
const messageBox = document.getElementById('messageBox');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const rules = {
  length: document.getElementById('lengthRule'),
  uppercase: document.getElementById('uppercaseRule'),
  lowercase: document.getElementById('lowercaseRule'),
  number: document.getElementById('numberRule'),
  special: document.getElementById('specialRule'),
};

function validatePassword(value) {
  if (typeof value !== 'string') {
    throw new Error('Password must be a string.');
  }

  const rulesStatus = {
    length: value.length >= 8 && value.length <= 20,
    uppercase: /[A-Z]/.test(value),
    lowercase: /[a-z]/.test(value),
    number: /[0-9]/.test(value),
    special: /[!@#$%^&*]/.test(value),
  };

  return rulesStatus;
}

function updateRulesDisplay(status) {
  Object.entries(status).forEach(([rule, valid]) => {
    const element = rules[rule];
    if (valid) {
      element.classList.add('valid');
      element.classList.remove('invalid');
    } else {
      element.classList.add('invalid');
      element.classList.remove('valid');
    }
  });
}

function updateStrength(value) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[a-z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[!@#$%^&*]/.test(value)) score += 1;

  const strengthPercent = (score / 5) * 100;
  strengthBar.style.width = `${strengthPercent}%`;

  if (score <= 2) {
    strengthBar.style.backgroundColor = '#ef4444';
    strengthText.textContent = 'Weak';
  } else if (score === 3 || score === 4) {
    strengthBar.style.backgroundColor = '#f59e0b';
    strengthText.textContent = 'Medium';
  } else if (score === 5) {
    strengthBar.style.backgroundColor = '#10b981';
    strengthText.textContent = 'Strong';
  } else {
    strengthBar.style.backgroundColor = '#2563eb';
    strengthText.textContent = 'None';
  }
}

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`;
}

function runValidation() {
  const password = passwordInput.value;
  try {
    const result = validatePassword(password);
    updateRulesDisplay(result);
    updateStrength(password);

    if (Object.values(result).every(Boolean)) {
      showMessage('Password is valid and strong.', 'success');
    } else {
      const errors = Object.entries(result)
        .filter(([, valid]) => !valid)
        .map(([rule]) => rule)
        .join(', ');
      showMessage(`Fix: ${errors}.`, 'error');
    }
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

passwordInput.addEventListener('input', runValidation);
validateBtn.addEventListener('click', runValidation);

togglePassword.addEventListener('click', () => {
  const type = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = type;
  togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
});
