<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LifeOS - Create Your Account</title>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    /* Dark Mode Theme Variables (Default) */
    :root {
      --bg-main: #03030a;
      --screen-bg: linear-gradient(to bottom, rgba(15, 12, 38, 0.8), rgba(3, 3, 10, 0.95)),
                   radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.15), transparent 70%),
                   radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      --card-bg: rgba(18, 18, 38, 0.65);
      --card-border: rgba(255, 255, 255, 0.08);
      --input-bg: rgba(13, 13, 28, 0.8);
      --input-border: rgba(255, 255, 255, 0.12);
      --text-main: #ffffff;
      --text-muted: #94a3b8;
      --accent-purple: #8b5cf6;
      --accent-blue: #3b82f6;
      --apple-svg-fill: #ffffff;
      --error-color: #ef4444;
    }

    /* Light Mode Theme Variables */
    body.light-mode {
      --bg-main: #e2e8f0;
      --screen-bg: linear-gradient(to bottom, #f8fafc, #f1f5f9),
                   radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.1), transparent 70%),
                   radial-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px);
      --card-bg: rgba(255, 255, 255, 0.85);
      --card-border: rgba(0, 0, 0, 0.08);
      --input-bg: rgba(241, 245, 249, 0.9);
      --input-border: rgba(203, 213, 225, 0.8);
      --text-main: #0f172a;
      --text-muted: #64748b;
      --apple-svg-fill: #000000;
      --error-color: #dc2626;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }

    body {
      background-color: var(--bg-main);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      color: var(--text-main);
    }

    /* Mobile Frame Container */
    .app-screen {
      width: 100%;
      max-width: 390px;
      height: 844px;
      background: var(--screen-bg);
      background-size: 100% 100%, 100% 100%, 20px 20px;
      border-radius: 36px;
      border: 1px solid var(--card-border);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 20px 16px;
      position: relative;
      overflow-y: auto;
    }

    /* Custom Scrollbar for inner card content */
    .app-screen::-webkit-scrollbar {
      width: 0px;
    }

    /* Header Nav */
    .header-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      z-index: 2;
    }

    .back-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-main);
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
    }

    .back-btn:hover {
      opacity: 0.8;
    }

    /* Theme Toggle Pill */
    .theme-toggle {
      display: flex;
      align-items: center;
      background: rgba(125, 125, 125, 0.15);
      border-radius: 20px;
      padding: 3px;
      gap: 4px;
      cursor: pointer;
      user-select: none;
    }

    .toggle-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: var(--text-muted);
      transition: all 0.3s ease;
    }

    .toggle-icon.active {
      background: #6366f1;
      color: #fff;
    }

    /* Main Form Card */
    .form-card {
      background: var(--card-bg);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid var(--card-border);
      border-radius: 24px;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      z-index: 2;
    }

    .welcome-title {
      font-size: 22px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .welcome-subtitle {
      font-size: 13px;
      color: var(--text-muted);
      margin-bottom: 16px;
    }

    /* Input Groups */
    .input-group {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 10px;
    }

    .input-label {
      font-size: 12px;
      color: var(--text-muted);
      font-weight: 400;
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 12px;
      color: var(--text-muted);
      width: 16px;
      height: 16px;
    }

    .input-icon-right {
      position: absolute;
      right: 12px;
      color: var(--text-muted);
      width: 16px;
      height: 16px;
      cursor: pointer;
    }

    .custom-input {
      width: 100%;
      background: var(--input-bg);
      border: 1px solid var(--input-border);
      border-radius: 10px;
      padding: 10px 36px 10px 36px;
      color: var(--text-main);
      font-size: 13px;
      outline: none;
    }

    .custom-input:focus {
      border-color: var(--accent-purple);
    }

    .custom-input.error {
      border-color: var(--error-color) !important;
    }

    .error-msg {
      font-size: 11px;
      color: var(--error-color);
      display: none;
      margin-top: 2px;
    }

    /* Checkbox Styles */
    .checkbox-container {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 8px 0 16px 0;
      font-size: 12px;
      color: var(--text-muted);
    }

    .checkbox-container input[type="checkbox"] {
      accent-color: var(--accent-purple);
      width: 16px;
      height: 16px;
      border-radius: 4px;
      cursor: pointer;
    }

    .checkbox-container a {
      color: #8b5cf6;
      text-decoration: none;
    }

    .checkbox-container a:hover {
      text-decoration: underline;
    }

    /* Primary Submit Button */
    .btn-create {
      width: 100%;
      padding: 12px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      color: white;
      background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(124, 58, 237, 0.35);
      margin-bottom: 16px;
      transition: transform 0.1s;
    }

    .btn-create:active {
      transform: scale(0.98);
    }

    /* Divider */
    .divider {
      display: flex;
      align-items: center;
      text-align: center;
      color: var(--text-muted);
      font-size: 11px;
      margin-bottom: 14px;
    }

    .divider::before, .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--card-border);
    }

    .divider span {
      padding: 0 8px;
    }

    /* Horizontal Social Buttons Grid */
    .social-grid {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }

    .social-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: var(--input-bg);
      border: 1px solid var(--input-border);
      border-radius: 10px;
      padding: 10px 4px;
      cursor: pointer;
      text-decoration: none;
      font-size: 13px;
      color: var(--text-main);
      font-weight: 500;
      transition: opacity 0.2s;
    }

    .social-btn:hover {
      opacity: 0.85;
    }

    .apple-icon {
      fill: var(--apple-svg-fill);
    }

    /* Footer Text */
    .signin-text {
      text-align: center;
      font-size: 13px;
      color: var(--text-muted);
    }

    .signin-text a {
      color: #8b5cf6;
      text-decoration: none;
      font-weight: 600;
    }

    .signin-text a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>

  <div class="app-screen">
    
    <!-- Top Nav Header -->
    <div class="header-nav">
      <a href="index.html" class="back-btn">
        <i data-lucide="arrow-left"></i> Back
      </a>

      <!-- Theme Toggle Pill -->
      <div class="theme-toggle" id="themeToggle">
        <div class="toggle-icon" id="sunIcon"><i data-lucide="sun" style="width:14px; height:14px;"></i></div>
        <div class="toggle-icon active" id="moonIcon"><i data-lucide="moon" style="width:14px; height:14px;"></i></div>
      </div>
    </div>

    <!-- Main Card -->
    <div class="form-card">
      <h1 class="welcome-title">Create Your Account</h1>
      <p class="welcome-subtitle">Start your journey with LifeOS</p>

      <form id="signUpForm" novalidate>
        <!-- Full Name -->
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <div class="input-wrapper">
            <i data-lucide="user" class="input-icon"></i>
            <input type="text" id="nameInput" class="custom-input" placeholder="Enter your full name" />
          </div>
          <span class="error-msg" id="nameError">Please enter your full name</span>
        </div>

        <!-- Email -->
        <div class="input-group">
          <label class="input-label">Email</label>
          <div class="input-wrapper">
            <i data-lucide="mail" class="input-icon"></i>
            <input type="email" id="emailInput" class="custom-input" placeholder="Enter your email address" />
          </div>
          <span class="error-msg" id="emailError">Please enter a valid email address</span>
        </div>

        <!-- Phone Number -->
        <div class="input-group">
          <label class="input-label">Phone Number (Optional)</label>
          <div class="input-wrapper">
            <i data-lucide="phone" class="input-icon"></i>
            <input type="tel" id="phoneInput" class="custom-input" placeholder="Enter your phone number" />
          </div>
        </div>

        <!-- Password -->
        <div class="input-group">
          <label class="input-label">Password</label>
          <div class="input-wrapper">
            <i data-lucide="lock" class="input-icon"></i>
            <input type="password" id="passwordInput" class="custom-input" placeholder="Create a strong password" />
            <span id="togglePasswordBtn">
              <i data-lucide="eye-off" id="togglePasswordIcon" class="input-icon-right"></i>
            </span>
          </div>
          <span class="error-msg" id="passwordError">Password must be at least 6 characters</span>
        </div>

        <!-- Confirm Password -->
        <div class="input-group">
          <label class="input-label">Confirm Password</label>
          <div class="input-wrapper">
            <i data-lucide="lock" class="input-icon"></i>
            <input type="password" id="confirmPasswordInput" class="custom-input" placeholder="Confirm your password" />
            <span id="toggleConfirmPasswordBtn">
              <i data-lucide="eye-off" id="toggleConfirmPasswordIcon" class="input-icon-right"></i>
            </span>
          </div>
          <span class="error-msg" id="confirmPasswordError">Passwords do not match</span>
        </div>

        <!-- Checkbox Terms -->
        <div class="checkbox-container">
          <input type="checkbox" id="termsCheckbox" checked />
          <label for="termsCheckbox">
            I agree to the <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>
          </label>
        </div>

        <!-- Submit Button -->
        <button type="submit" class="btn-create">Create Account</button>
      </form>

      <!-- Divider -->
      <div class="divider">
        <span>or continue with</span>
      </div>

      <!-- Social Logins Row -->
      <div class="social-grid">
        <a href="https://accounts.google.com/" target="_blank" class="social-btn">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          Google
        </a>

        <a href="https://appleid.apple.com/" target="_blank" class="social-btn">
          <svg class="apple-icon" width="16" height="16" viewBox="0 0 24 24">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.62-.75 1.04-1.8 0.93-2.85-.9.04-2 0.6-2.65 1.35-.58.67-1.09 1.75-.95 2.8.99.08 2.03-.53 2.67-1.3"/>
          </svg>
          Apple
        </a>

        <a href="https://login.live.com/" target="_blank" class="social-btn">
          <svg width="16" height="16" viewBox="0 0 23 23">
            <path fill="#f35325" d="M1 1h10v10H1z"/>
            <path fill="#81bc06" d="M12 1h10v10H1z"/>
            <path fill="#05a6f0" d="M1 12h10v10H1z"/>
            <path fill="#ffba08" d="M12 12h10v10H1z"/>
          </svg>
          Microsoft
        </a>
      </div>

      <!-- Bottom Sign In Link -->
      <p class="signin-text">
        Already have an account? <a href="signin.html">Sign In</a>
      </p>
    </div>

  </div>

  <script>
    // Initialize Lucide Icons
    lucide.createIcons();

    // DOM Elements
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    const signUpForm = document.getElementById('signUpForm');

    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const termsCheckbox = document.getElementById('termsCheckbox');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    // Theme Toggle Handler
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      sunIcon.classList.toggle('active', isLight);
      moonIcon.classList.toggle('active', !isLight);
    });

    // Toggle Password Visibility
    function setupPasswordToggle(toggleBtnId, inputId, iconId) {
      document.getElementById(toggleBtnId).addEventListener('click', () => {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(iconId);
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        icon.setAttribute('data-lucide', isPassword ? 'eye' : 'eye-off');
        lucide.createIcons();
      });
    }

    setupPasswordToggle('togglePasswordBtn', 'passwordInput', 'togglePasswordIcon');
    setupPasswordToggle('toggleConfirmPasswordBtn', 'confirmPasswordInput', 'toggleConfirmPasswordIcon');

    // Validation Helpers
    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Input listeners to reset error states
    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const errElement = document.getElementById(input.id.replace('Input', 'Error'));
        if (errElement) errElement.style.display = 'none';
      });
    });

    // Form Submission Handler
    signUpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      if (!nameInput.value.trim()) {
        nameInput.classList.add('error');
        nameError.style.display = 'block';
        isValid = false;
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        emailInput.classList.add('error');
        emailError.style.display = 'block';
        isValid = false;
      }

      if (!passwordInput.value || passwordInput.value.length < 6) {
        passwordInput.classList.add('error');
        passwordError.style.display = 'block';
        isValid = false;
      }

      if (passwordInput.value !== confirmPasswordInput.value) {
        confirmPasswordInput.classList.add('error');
        confirmPasswordError.style.display = 'block';
        isValid = false;
      }

      if (!termsCheckbox.checked) {
        alert('Please agree to the Terms of Service and Privacy Policy to continue.');
        isValid = false;
      }

      if (isValid) {
        // Redirect to Dashboard on successful registration
        window.location.href = "dashboard.html";
      }
    });
  </script>
</body>
</html>