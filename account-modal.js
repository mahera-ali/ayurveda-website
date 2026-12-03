/* ==========================================================================
   Dr. Veda — Customer Account Modal Controller (Signup & Sign In)
   Works cleanly across index.html, shop.html, about.html, and contact.html.
   Never fabricates successful registration or Google OAuth without a backend.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const accountModal = document.getElementById('accountModal');
  if (!accountModal) return;

  const accountBtn = document.getElementById('accountBtn');
  const signupView = document.getElementById('accountSignupView');
  const signinView = document.getElementById('accountSigninView');
  const switchToSigninBtn = document.getElementById('switchToSigninBtn');
  const switchToSignupBtn = document.getElementById('switchToSignupBtn');

  const signupForm = document.getElementById('accountSignupForm');
  const fullNameInput = document.getElementById('signupFullName');
  const emailInput = document.getElementById('signupEmail');
  const mobileInput = document.getElementById('signupMobile');
  const passwordInput = document.getElementById('signupPassword');
  const confirmPasswordInput = document.getElementById('signupConfirmPassword');
  const termsCheckbox = document.getElementById('signupTerms');
  const signupSubmitBtn = document.getElementById('signupSubmitBtn');
  const signupFeedback = document.getElementById('signupFeedback');
  const googleSignupBtn = document.getElementById('googleSignupBtn');

  const signinForm = document.getElementById('accountForm');
  const signinFeedback = document.getElementById('accountFeedback');

  const policyBox = document.getElementById('accountPolicyBox');
  const policyTitle = document.getElementById('accountPolicyTitle');
  const policyText = document.getElementById('accountPolicyText');
  const policyCloseBtn = document.getElementById('accountPolicyClose');

  const POLICY_COPY = {
    privacy: {
      title: 'Dr. Veda Privacy Policy',
      text: 'Your personal details (name, email address, and mobile number) are collected solely to create and manage your Dr. Veda account, process orders, and coordinate support. We never sell customer data to third parties.'
    },
    terms: {
      title: 'Dr. Veda Terms & Conditions',
      text: 'By creating an account with Dr. Veda, you confirm that the registration information provided is accurate and agree to maintain the confidentiality of your login credentials for personal wellness purchases.'
    }
  };

  function setStatus(el, message, tone) {
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = '';
      el.className = 'account-status-banner';
      return;
    }
    el.hidden = false;
    el.textContent = message;
    el.className = `account-status-banner account-status-banner--${tone || 'info'}`;
  }

  function clearFieldError(input) {
    if (!input) return;
    const box = input.closest('.account-input-box');
    const group = input.closest('.account-field-group');
    const errEl = group ? group.querySelector('.account-field-error') : null;
    if (box) box.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = '';
    }
  }

  function showFieldError(input, message) {
    if (!input) return;
    const box = input.closest('.account-input-box');
    const group = input.closest('.account-field-group');
    const errEl = group ? group.querySelector('.account-field-error') : null;
    if (box) box.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    if (errEl) {
      errEl.hidden = false;
      errEl.textContent = message;
    }
  }

  function resetPasswordVisibility() {
    accountModal.querySelectorAll('.account-password-toggle').forEach((toggleBtn) => {
      const targetId = toggleBtn.getAttribute('data-toggle-password');
      const targetInput = targetId ? document.getElementById(targetId) : null;
      if (targetInput) targetInput.type = 'password';
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Show password');
      const eyeOffIcon = toggleBtn.querySelector('[data-eye-off]');
      const eyeOnIcon = toggleBtn.querySelector('[data-eye-on]');
      if (eyeOffIcon) eyeOffIcon.hidden = false;
      if (eyeOnIcon) eyeOnIcon.hidden = true;
    });
  }

  function resetAllErrors() {
    [fullNameInput, emailInput, mobileInput, passwordInput, confirmPasswordInput].forEach(clearFieldError);
    if (termsCheckbox) termsCheckbox.removeAttribute('aria-invalid');
    setStatus(signupFeedback, '', 'info');
  }

  function setActiveView(mode) {
    const isSignin = mode === 'signin';
    if (signupView) signupView.hidden = isSignin;
    if (signinView) signinView.hidden = !isSignin;
    if (policyBox) policyBox.hidden = true;
    setStatus(signupFeedback, '', 'info');
    if (signinFeedback) signinFeedback.textContent = '';

    const focusTarget = isSignin ? document.getElementById('accountEmail') : fullNameInput;
    if (focusTarget) {
      window.setTimeout(() => focusTarget.focus(), 40);
    }
  }

  function syncBodyScrollLock() {
    const isModalOpen = !accountModal.hidden;
    document.documentElement.classList.toggle('account-scroll-locked', isModalOpen);
    document.body.classList.toggle('account-scroll-locked', isModalOpen);
    document.documentElement.style.overflow = isModalOpen ? 'hidden' : '';
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
  }

  const modalVisibilityObserver = new MutationObserver(() => {
    syncBodyScrollLock();
  });
  modalVisibilityObserver.observe(accountModal, {
    attributes: true,
    attributeFilter: ['hidden']
  });
  syncBodyScrollLock();

  if (accountBtn) {
    accountBtn.addEventListener('click', () => {
      resetAllErrors();
      resetPasswordVisibility();
      setActiveView('signup');
      window.setTimeout(syncBodyScrollLock, 0);
    });
  }

  if (switchToSigninBtn) {
    switchToSigninBtn.addEventListener('click', () => setActiveView('signin'));
  }

  if (switchToSignupBtn) {
    switchToSignupBtn.addEventListener('click', () => setActiveView('signup'));
  }

  /* Password visibility toggles for both Signup & Sign In inputs */
  accountModal.querySelectorAll('.account-password-toggle').forEach((toggleBtn) => {
    toggleBtn.addEventListener('click', () => {
      const targetId = toggleBtn.getAttribute('data-toggle-password');
      const targetInput = targetId ? document.getElementById(targetId) : null;
      if (!targetInput) return;

      const nextVisible = targetInput.type === 'password';
      targetInput.type = nextVisible ? 'text' : 'password';
      toggleBtn.setAttribute('aria-pressed', String(nextVisible));
      toggleBtn.setAttribute('aria-label', nextVisible ? 'Hide password' : 'Show password');

      const eyeOffIcon = toggleBtn.querySelector('[data-eye-off]');
      const eyeOnIcon = toggleBtn.querySelector('[data-eye-on]');
      if (eyeOffIcon) eyeOffIcon.hidden = nextVisible;
      if (eyeOnIcon) eyeOnIcon.hidden = !nextVisible;
    });
  });

  /* Policy links display inline policy details without losing form entries */
  accountModal.querySelectorAll('.account-policy-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const docKey = link.getAttribute('data-policy-type') || 'privacy';
      const entry = POLICY_COPY[docKey] || POLICY_COPY.privacy;
      if (policyBox && policyTitle && policyText) {
        const sameOpen = !policyBox.hidden && policyTitle.textContent === entry.title;
        if (sameOpen) {
          policyBox.hidden = true;
        } else {
          policyTitle.textContent = entry.title;
          policyText.textContent = entry.text;
          policyBox.hidden = false;
        }
      }
    });
  });

  if (policyCloseBtn && policyBox) {
    policyCloseBtn.addEventListener('click', () => {
      policyBox.hidden = true;
    });
  }

  /* Clear inline field error while user edits */
  [fullNameInput, emailInput, mobileInput, passwordInput, confirmPasswordInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      clearFieldError(input);
      if (signupFeedback && !signupFeedback.hidden) {
        setStatus(signupFeedback, '', 'info');
      }
    });
  });

  if (termsCheckbox) {
    termsCheckbox.addEventListener('change', () => {
      termsCheckbox.removeAttribute('aria-invalid');
      if (signupFeedback && !signupFeedback.hidden) {
        setStatus(signupFeedback, '', 'info');
      }
    });
  }

  /* Validate Signup inputs */
  function validateSignupForm() {
    resetAllErrors();
    let firstInvalid = null;

    const fullName = fullNameInput ? fullNameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const rawMobile = mobileInput ? mobileInput.value.trim() : '';
    const mobileDigits = rawMobile.replace(/\D/g, '');
    const password = passwordInput ? passwordInput.value : '';
    const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : '';

    if (fullName.length < 2) {
      showFieldError(fullNameInput, 'Please enter your full name (at least 2 characters).');
      firstInvalid = firstInvalid || fullNameInput;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      firstInvalid = firstInvalid || emailInput;
    }

    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      showFieldError(mobileInput, 'Please enter a valid 10 to 15 digit mobile number.');
      firstInvalid = firstInvalid || mobileInput;
    }

    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      showFieldError(passwordInput, 'Password must be at least 8 characters and include a letter and a number.');
      firstInvalid = firstInvalid || passwordInput;
    }

    if (!confirmPassword || confirmPassword !== password) {
      showFieldError(confirmPasswordInput, 'Passwords do not match.');
      firstInvalid = firstInvalid || confirmPasswordInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      setStatus(signupFeedback, 'Please review the highlighted fields above.', 'error');
      return null;
    }

    if (!termsCheckbox || !termsCheckbox.checked) {
      if (termsCheckbox) {
        termsCheckbox.setAttribute('aria-invalid', 'true');
        termsCheckbox.focus();
      }
      setStatus(signupFeedback, 'Please agree to the Privacy Policy and Terms & Conditions to continue.', 'error');
      return null;
    }

    return {
      fullName,
      email,
      mobile: rawMobile,
      password
    };
  }

  function setLoadingState(isLoading) {
    if (!signupSubmitBtn) return;
    signupSubmitBtn.disabled = isLoading;
    signupSubmitBtn.innerHTML = isLoading
      ? '<span>Creating Account...</span>'
      : '<span>Create Account</span><span class="account-btn-arrow" aria-hidden="true">&rarr;</span>';
  }

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = validateSignupForm();
      if (!payload) return;

      const authCfg = window.DRVEDA_AUTH_CONFIG || {};
      const endpoint = typeof authCfg.registerEndpoint === 'string' ? authCfg.registerEndpoint.trim() : '';

      setLoadingState(true);
      setStatus(signupFeedback, '', 'info');

      try {
        if (!endpoint) {
          setStatus(
            signupFeedback,
            'Your registration details are validated, but customer signup requires a connected authentication backend (window.DRVEDA_AUTH_CONFIG.registerEndpoint).',
            'info'
          );
          return;
        }

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || 'Unable to complete registration. Please try again.');
        }

        setStatus(
          signupFeedback,
          data.message || 'Account created successfully! You may now sign in with your credentials.',
          'success'
        );
        signupForm.reset();
      } catch (err) {
        setStatus(
          signupFeedback,
          err && err.message ? err.message : 'Unable to complete registration right now.',
          'error'
        );
      } finally {
        setLoadingState(false);
      }
    });
  }

  if (googleSignupBtn) {
    googleSignupBtn.addEventListener('click', () => {
      const authCfg = window.DRVEDA_AUTH_CONFIG || {};
      const googleUrl = typeof authCfg.googleAuthUrl === 'string' ? authCfg.googleAuthUrl.trim() : '';

      if (typeof authCfg.onGoogleSignup === 'function') {
        authCfg.onGoogleSignup();
        return;
      }

      if (googleUrl) {
        window.location.assign(googleUrl);
        return;
      }

      setStatus(
        signupFeedback,
        'Google authentication is not configured for this site yet. Please use the email form above or sign in.',
        'info'
      );
    });
  }

  /* Keep Sign In feedback consistent if #accountForm exists */
  if (signinForm) {
    signinForm.addEventListener('submit', () => {
      if (signinFeedback) {
        signinFeedback.classList.add('account-status-banner', 'account-status-banner--success');
      }
    });
  }
});
