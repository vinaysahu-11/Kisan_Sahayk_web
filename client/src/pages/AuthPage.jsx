import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../services/api';

const stateOptions = ['Maharashtra', 'Punjab', 'Karnataka', 'Madhya Pradesh', 'Uttar Pradesh'];
const districtOptions = ['Pune', 'Mumbai', 'Nagpur'];

export default function AuthPage() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [sentPhone, setSentPhone] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [sendLoading, setSendLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [resendLabel, setResendLabel] = useState('Resend in 0:24');
  const otpRefs = useRef([]);

  const maskedPhone = useMemo(() => {
    if (!sentPhone) return '';
    return `+91 98${sentPhone.slice(2, 6)}XXXXXX${sentPhone.slice(-2)}`;
  }, [sentPhone]);

  const handlePhoneChange = (event) => {
    const value = event.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(value);
  };

  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    if (!state || !district) {
      alert('Please select state and district');
      return;
    }

    setSendLoading(true);
    try {
      await apiRequest('/api/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, state, district })
      });
      setSentPhone(phone);
      setShowOtp(true);
      setOtp(['', '', '', '', '', '']);
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 0);
    } catch (error) {
      alert(error.message || 'Unable to send OTP. Please try again.');
    } finally {
      setSendLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const next = [...otp];
    next[index] = value.replace(/\D/g, '').slice(0, 1);
    setOtp(next);
    if (next[index] && index < otpRefs.current.length - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      alert('Please enter all 6 digits');
      return;
    }

    setVerifyLoading(true);
    try {
      await apiRequest('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, otp: otpValue, state, district })
      });
      navigate('/role-select');
    } catch (error) {
      alert(error.message || 'OTP verification failed. Please try again.');
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleChangeNumber = (event) => {
    event.preventDefault();
    setShowOtp(false);
    setPhone('');
    setState('');
    setDistrict('');
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="hero-content">
          <h1 className="hero-heading">Cultivating digital precision for every farmer.</h1>
          <p className="hero-subtext">
            Join over 500,000+ farmers across India leveraging AI-driven insights to maximize their yield and profits.
          </p>

          <div className="feature-cards">
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <div className="feature-card-text">
                <h3>Mandi Prices</h3>
                <p>Real-time local market updates daily.</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <div className="feature-card-text">
                <h3>AI Assistant</h3>
                <p>Instant crop disease diagnosis via photo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrapper">
          <div className="auth-brand">
            <div className="brand-icon">🌾</div>
            <div className="brand-text">Kisan Sahayak</div>
          </div>

          <h2 className="auth-heading">Welcome Back</h2>
          <p className="auth-subheading">Sign in to your farm dashboard</p>

          <form id="authForm" className="auth-form" onSubmit={(e) => e.preventDefault()}>
            {!showOtp ? (
              <div id="phoneState" className="form-state">
                <div className="input-group">
                  <div className="phone-input-wrapper">
                    <span className="phone-prefix">+91</span>
                    <input
                      type="tel"
                      id="phoneInput"
                      className="phone-input"
                      placeholder="Enter 10-digit number"
                      maxLength="10"
                      inputMode="numeric"
                      value={phone}
                      onChange={handlePhoneChange}
                    />
                  </div>
                </div>

                <div className="dropdown-row">
                  <select id="stateSelect" className="dropdown-select" value={state} onChange={(e) => setState(e.target.value)}>
                    <option value="">Select State</option>
                    {stateOptions.map((item) => <option key={item} value={item.toLowerCase().replace(/ /g, '-')}>{item}</option>)}
                  </select>

                  <select id="districtSelect" className="dropdown-select" value={district} onChange={(e) => setDistrict(e.target.value)}>
                    <option value="">Select District</option>
                    {districtOptions.map((item) => <option key={item} value={item.toLowerCase()}>{item}</option>)}
                  </select>
                </div>

                <button type="button" id="sendOtpBtn" className="btn btn-primary" onClick={handleSendOtp} disabled={sendLoading}>
                  {sendLoading ? 'Sending...' : 'Send OTP'}
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            ) : (
              <div id="otpState" className="form-state">
                <div className="otp-confirmation">
                  <div className="otp-check">✓</div>
                  <p className="otp-sent-text">OTP Sent to <strong id="otpPhone">{maskedPhone}</strong></p>
                  <a href="#" id="changeNumberLink" className="change-link" onClick={handleChangeNumber}>Change Number</a>
                </div>

                <div className="otp-inputs">
                  {otp.map((value, index) => (
                    <input
                      key={index}
                      ref={(el) => { otpRefs.current[index] = el; }}
                      type="text"
                      className="otp-input"
                      inputMode="numeric"
                      maxLength="1"
                      value={value}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    />
                  ))}
                </div>

                <button type="button" id="verifyBtn" className="btn btn-primary" onClick={handleVerify} disabled={verifyLoading}>
                  {verifyLoading ? 'Verifying...' : 'Verify & Login'}
                  <span className="btn-arrow">→</span>
                </button>

                <p className="resend-text">Didn't receive code? <span id="resendTimer">{resendLabel}</span></p>
                <p className="auto-signup-text">
                  New to Kisan Sahayak? <span className="auto-signup-highlight">Create account automatically</span>
                </p>
              </div>
            )}
          </form>

          <div className="auth-bottom-icons">
            <div className="icon-item"><span className="icon">🔒</span><span className="label">Secure</span></div>
            <div className="icon-item"><span className="icon">🗣️</span><span className="label">Vernacular</span></div>
            <div className="icon-item"><span className="icon">📞</span><span className="label">24/7 Help</span></div>
          </div>
        </div>
      </div>

      <footer className="auth-footer">
        <div className="footer-left">
          <strong>Kisan Sahayak</strong>
          <p>© 2024 Kisan Sahayak. Cultivating digital precision.</p>
        </div>
        <div className="footer-right">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#support">Farmer Support</a>
        </div>
      </footer>
    </div>
  );
}
