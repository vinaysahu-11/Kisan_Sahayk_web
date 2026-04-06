class AuthManager {
  constructor() {
    this.phoneState = document.getElementById('phoneState');
    this.otpState = document.getElementById('otpState');
    this.phoneInput = document.getElementById('phoneInput');
    this.stateSelect = document.getElementById('stateSelect');
    this.districtSelect = document.getElementById('districtSelect');
    this.sendOtpBtn = document.getElementById('sendOtpBtn');
    this.verifyBtn = document.getElementById('verifyBtn');
    this.changeNumberLink = document.getElementById('changeNumberLink');
    this.otpPhone = document.getElementById('otpPhone');
    this.resendTimer = document.getElementById('resendTimer');
    this.authForm = document.getElementById('authForm');
    this.otpInputs = document.querySelectorAll('.otp-input');
    this.lastRequest = {
      phone: '',
      state: '',
      district: ''
    };

    this.setupEventListeners();
  }

  setupEventListeners() {
    this.phoneInput.addEventListener('input', this.formatPhoneInput.bind(this));

    this.sendOtpBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.handleSendOTP();
    });

    this.verifyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.handleVerifyOTP();
    });

    this.changeNumberLink.addEventListener('click', (e) => {
      e.preventDefault();
      this.resetToPhoneState();
    });

    // OTP input focus & auto-advance
    this.otpInputs.forEach((input, index) => {
      input.addEventListener('input', (e) => {
        if (e.target.value.length === 1 && index < this.otpInputs.length - 1) {
          this.otpInputs[index + 1].focus();
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
          this.otpInputs[index - 1].focus();
        }
      });
    });
  }

  formatPhoneInput(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) {
      value = value.slice(0, 10);
    }
    e.target.value = value;
  }

  handleSendOTP() {
    const phone = this.phoneInput.value.trim();
    const state = this.stateSelect.value;
    const district = this.districtSelect.value;

    if (!phone || phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      this.phoneInput.focus();
      return;
    }

    if (!state || !district) {
      alert('Please select state and district');
      return;
    }

    // Disable button and show sending state
    this.sendOtpBtn.disabled = true;
    this.sendOtpBtn.textContent = 'Sending...';

    this.apiRequest('/api/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, state, district })
    })
      .then(() => {
        this.lastRequest = { phone, state, district };
        this.showOTPState(phone, state, district);
      })
      .catch((error) => {
        alert(error.message || 'Unable to send OTP. Please try again.');
      })
      .finally(() => {
        this.sendOtpBtn.disabled = false;
        this.sendOtpBtn.textContent = 'Send OTP →';
      });
  }

  showOTPState(phone, state, district) {
    // Format phone for display
    const maskedPhone = '98' + phone.slice(2, 6) + 'XXXXXX' + phone.slice(-2);
    this.otpPhone.textContent = '+91 ' + maskedPhone;

    // Hide phone state, show OTP state
    this.phoneState.classList.add('hidden');
    this.otpState.classList.remove('hidden');

    // Start resend timer
    this.startResendTimer();

    // Clear OTP inputs
    this.otpInputs.forEach((input) => {
      input.value = '';
    });

    // Focus first OTP input
    this.otpInputs[0].focus();
  }

  startResendTimer() {
    let seconds = 24;
    const timerInterval = setInterval(() => {
      seconds--;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      this.resendTimer.textContent = `Resend in ${mins}:${secs.toString().padStart(2, '0')}`;

      if (seconds <= 0) {
        clearInterval(timerInterval);
        this.resendTimer.textContent = 'Resend now';
        this.resendTimer.style.cursor = 'pointer';
      }
    }, 1000);
  }

  getOTPValue() {
    return Array.from(this.otpInputs).map((input) => input.value).join('');
  }

  handleVerifyOTP() {
    const otp = this.getOTPValue();

    if (otp.length !== 6) {
      alert('Please enter all 6 digits');
      return;
    }

    // Disable button and show verifying state
    this.verifyBtn.disabled = true;
    this.verifyBtn.textContent = 'Verifying...';

    this.apiRequest('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({
        phone: this.lastRequest.phone || this.phoneInput.value.trim(),
        otp,
        state: this.lastRequest.state || this.stateSelect.value,
        district: this.lastRequest.district || this.districtSelect.value
      })
    })
      .then(() => {
        window.location.href = '/role-select';
      })
      .catch((error) => {
        alert(error.message || 'OTP verification failed. Please try again.');
      })
      .finally(() => {
        this.verifyBtn.disabled = false;
        this.verifyBtn.textContent = 'Verify & Continue';
      });
  }

  async apiRequest(url, options = {}) {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json'
      },
      ...options
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok || payload.success === false) {
      throw new Error(payload.message || 'Request failed');
    }

    return payload;
  }

  resetToPhoneState() {
    this.phoneState.classList.remove('hidden');
    this.otpState.classList.add('hidden');

    this.phoneInput.value = '';
    this.stateSelect.value = '';
    this.districtSelect.value = '';

    this.sendOtpBtn.disabled = false;
    this.sendOtpBtn.textContent = 'Send OTP →';

    this.phoneInput.focus();
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  new AuthManager();
});
