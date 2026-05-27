import React, { useState } from 'react';
import { X, Smartphone, Mail, User, Lock, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  // States: 'login' | 'register-step1' | 'register-step2' | 'success'
  const [step, setStep] = useState('login');
  
  // Input Form States
  const [mobileNumber, setMobileNumber] = useState('');
  const [loginOtp, setLoginOtp] = useState('');
  
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regOtp, setRegOtp] = useState('');
  
  const [regFullName, setRegFullName] = useState('');
  const [regMailOtp, setRegMailOtp] = useState('');

  // Error Message States
  const [error, setError] = useState('');
  const [otpSentMsg, setOtpSentMsg] = useState('');
  const [loginOtpSent, setLoginOtpSent] = useState(false);
  const [regOtpSent, setRegOtpSent] = useState(false);

  if (!isOpen) return null;

  // Handle Login Submission
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!mobileNumber || mobileNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!loginOtp || loginOtp.length < 4) {
      setError('Please enter the OTP received on your mobile.');
      return;
    }

    // Trigger custom lady cart loading animation
    setStep('loading-cart');
    setTimeout(() => {
      onAuthSuccess('abhsbha'); 
      setStep('success');
      setTimeout(() => {
        onClose();
        resetForm();
      }, 1500);
    }, 3000);
  };

  // Handle Register Step 1 (Email, Mobile, Mobile OTP)
  const handleRegisterStep1Submit = (e) => {
    e.preventDefault();
    setError('');

    if (!regEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!regMobile || regMobile.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!regOtp) {
      setError('Please enter the verification OTP sent to your mobile.');
      return;
    }

    // Move to Registration Step 2
    setStep('register-step2');
    setOtpSentMsg('A verification code has been sent to your email ID.');
    setTimeout(() => setOtpSentMsg(''), 4000);
  };

  // Handle Register Step 2 (Full Name, Email OTP)
  const handleRegisterStep2Submit = (e) => {
    e.preventDefault();
    setError('');

    if (!regFullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!regMailOtp) {
      setError('Please enter the OTP received on your email ID.');
      return;
    }

    // Trigger custom lady cart loading animation
    setStep('loading-cart');
    setTimeout(() => {
      onAuthSuccess(regFullName.trim());
      setStep('success');
      setTimeout(() => {
        onClose();
        resetForm();
      }, 1500);
    }, 3000);
  };

  const resetForm = () => {
    setStep('login');
    setMobileNumber('');
    setLoginOtp('');
    setRegEmail('');
    setRegMobile('');
    setRegOtp('');
    setRegFullName('');
    setRegMailOtp('');
    setError('');
    setOtpSentMsg('');
    setLoginOtpSent(false);
    setRegOtpSent(false);
  };

  const triggerLoginMobileOtp = () => {
    setLoginOtpSent(true);
    setOtpSentMsg('OTP sent! Use any 6-digit code to verify.');
    setTimeout(() => setOtpSentMsg(''), 4000);
  };

  const triggerRegMobileOtp = () => {
    setRegOtpSent(true);
    setOtpSentMsg('OTP sent! Use any 6-digit code to verify.');
    setTimeout(() => setOtpSentMsg(''), 4000);
  };

  return (
    <div className="sidebar-backdrop" style={{ zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div 
        className="filter-sidebar-container" 
        onClick={(e) => e.stopPropagation()} 
        style={{
          width: '100%',
          maxWidth: '450px',
          height: 'auto',
          maxHeight: '90vh',
          borderRadius: '20px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#fff',
          border: '1px solid rgba(0, 102, 255, 0.1)'
        }}
      >
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.02) 0%, rgba(0, 210, 255, 0.02) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #0051b3, #00d2ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <Sparkles size={16} fill="#fff" />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              {step === 'login' && 'Login to Shopper'}
              {(step === 'register-step1' || step === 'register-step2') && 'Create Account'}
              {step === 'success' && 'Welcome!'}
            </h3>
          </div>
          <button 
            onClick={() => {
              onClose();
              resetForm();
            }} 
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              padding: '0.25rem',
              borderRadius: '50%',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f5f9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            aria-label="Close authentication modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div style={{ padding: '2rem 1.75rem', overflowY: 'auto' }}>
          
          {/* Step Indicator Tabs for Registration */}
          {(step === 'register-step1' || step === 'register-step2') && (
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{
                flex: 1,
                height: '4px',
                borderRadius: '2px',
                backgroundColor: 'var(--primary)',
                opacity: 1
              }} />
              <div style={{
                flex: 1,
                height: '4px',
                borderRadius: '2px',
                backgroundColor: 'var(--primary)',
                opacity: step === 'register-step2' ? 1 : 0.25,
                transition: 'opacity 0.3s'
              }} />
            </div>
          )}

          {/* Feedback Messages */}
          {error && (
            <div style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              color: '#ef4444',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.25rem'
            }}>
              {error}
            </div>
          )}

          {otpSentMsg && (
            <div style={{
              backgroundColor: '#ecfdf5',
              border: '1px solid #d1fae5',
              color: '#059669',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.25rem'
            }}>
              {otpSentMsg}
            </div>
          )}

          {/* Step 1: LOGIN FORM */}
          {step === 'login' && (
            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0', lineHeight: '1.4rem' }}>
                Enter your mobile number and the OTP received to login instantly.
              </p>
              
              {/* Mobile Number Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Mobile Number</label>
                <div style={{ position: 'relative' }}>
                  <Smartphone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="tel" 
                    placeholder="Enter 10-digit mobile number" 
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                  {mobileNumber.length === 10 && (
                    <button 
                      type="button"
                      onClick={triggerLoginMobileOtp}
                      style={{
                        position: 'absolute',
                        right: '0.75rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: loginOtpSent ? '#10b981' : 'var(--primary-light)',
                        color: loginOtpSent ? '#fff' : 'var(--primary)',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: loginOtpSent ? '0 2px 6px rgba(16, 185, 129, 0.2)' : 'none'
                      }}
                    >
                      {loginOtpSent ? 'OTP Sent!' : 'Send OTP'}
                    </button>
                  )}
                </div>
              </div>

              {/* OTP Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>OTP (One Time Password)</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="password" 
                    placeholder="Enter OTP (e.g. 123456)" 
                    value={loginOtp}
                    onChange={(e) => setLoginOtp(e.target.value.slice(0, 6))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none',
                      letterSpacing: loginOtp ? '0.25em' : 'normal'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Verify & Login Button */}
              <button 
                type="submit" 
                className="btn-login"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--primary)',
                  color: '#fff',
                  border: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: 'var(--shadow-md)',
                  marginTop: '0.5rem'
                }}
              >
                <span>Verify & Login</span>
                <ArrowRight size={16} />
              </button>

              {/* Red Register Option */}
              <div style={{
                textAlign: 'center',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                marginTop: '1rem'
              }}>
                New User?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('register-step1');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444', // Red text
                    fontWeight: 800,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    padding: 0,
                    fontSize: '0.85rem'
                  }}
                >
                  Register
                </button>
              </div>
            </form>
          )}

          {/* Step 2: REGISTER - STEP 1 (Email, Mobile, OTP) */}
          {step === 'register-step1' && (
            <form onSubmit={handleRegisterStep1Submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0', lineHeight: '1.4rem' }}>
                Fill in your registration details and verify your mobile number.
              </p>

              {/* Email ID Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Email ID</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Mobile ID Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Mobile Number</label>
                <div style={{ position: 'relative' }}>
                  <Smartphone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="tel" 
                    placeholder="Enter your mobile number" 
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                  {regMobile.length === 10 && (
                    <button 
                      type="button"
                      onClick={triggerRegMobileOtp}
                      style={{
                        position: 'absolute',
                        right: '0.75rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: regOtpSent ? '#10b981' : 'var(--primary-light)',
                        color: regOtpSent ? '#fff' : 'var(--primary)',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: regOtpSent ? '0 2px 6px rgba(16, 185, 129, 0.2)' : 'none'
                      }}
                    >
                      {regOtpSent ? 'OTP Sent!' : 'Send OTP'}
                    </button>
                  )}
                </div>
              </div>

              {/* OTP for verification Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Mobile Verification OTP</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="text" 
                    placeholder="Enter OTP received on mobile" 
                    value={regOtp}
                    onChange={(e) => setRegOtp(e.target.value.slice(0, 6))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Save & Next Button */}
              <button 
                type="submit" 
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--primary)',
                  color: '#fff',
                  border: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: 'var(--shadow-md)',
                  marginTop: '0.5rem'
                }}
              >
                <span>Save & Next</span>
                <ArrowRight size={16} />
              </button>

              {/* Back to Login Option */}
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('login');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    padding: 0
                  }}
                >
                  Login here
                </button>
              </div>
            </form>
          )}

          {/* Step 3: REGISTER - STEP 2 (Full Name, Email OTP) */}
          {step === 'register-step2' && (
            <form onSubmit={handleRegisterStep2Submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0', lineHeight: '1.4rem' }}>
                Enter your full name and the OTP sent to your Email ID to complete registration.
              </p>

              {/* Full Name Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="text" 
                    placeholder="Enter your full name" 
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Email OTP Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Email Verification OTP</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                  <input 
                    type="text" 
                    placeholder="Enter OTP received on mailid (e.g. 123456)" 
                    value={regMailOtp}
                    onChange={(e) => setRegMailOtp(e.target.value.slice(0, 6))}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Next Button in premium Blue Color */}
              <button 
                type="submit" 
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: '10px',
                  backgroundColor: '#0066ff', // Premium Blue color
                  color: '#fff',
                  border: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(0, 102, 255, 0.25)',
                  marginTop: '0.5rem',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#0052cc'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#0066ff'}
              >
                <span>Register & Login</span>
                <CheckCircle size={16} />
              </button>

              {/* Back to Step 1 Option */}
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('register-step1');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    padding: 0
                  }}
                >
                  Go Back
                </button>
              </div>
            </form>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem 0',
              textAlign: 'center',
              gap: '1rem'
            }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                backgroundColor: '#ecfdf5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#10b981',
                boxShadow: '0 10px 20px rgba(16, 185, 129, 0.1)',
                animation: 'pulse 2s infinite'
              }}>
                <CheckCircle size={32} />
              </div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.5rem 0 0 0' }}>
                Authentication Successful!
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                Redirecting you to the Shopper dashboard...
              </p>
            </div>
          )}

          {/* Custom Lady Cart Loading Animation Step */}
          {step === 'loading-cart' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2.5rem 1.5rem',
              textAlign: 'center',
              gap: '1.75rem',
              width: '100%',
              backgroundColor: '#fff',
              borderRadius: '20px'
            }}>
              {/* Inject local CSS animations */}
              <style>{`
                @keyframes clean-walk {
                  0% { transform: translateX(-140px); }
                  100% { transform: translateX(380px); }
                }
                @keyframes clean-bob {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(-4px); }
                }
                @keyframes wheel-spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
                @keyframes float-item {
                  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.8; }
                  50% { transform: translateY(-10px) rotate(15deg); opacity: 1; }
                }
                @keyframes pulse-bar {
                  0% { width: 0%; }
                  50% { width: 70%; }
                  100% { width: 100%; }
                }
                @keyframes leg-swing-left {
                  0%, 100% { transform: rotate(-22deg); }
                  50% { transform: rotate(18deg); }
                }
                @keyframes leg-swing-right {
                  0%, 100% { transform: rotate(18deg); }
                  50% { transform: rotate(-22deg); }
                }
                @keyframes arm-swing-left {
                  0%, 100% { transform: rotate(-14deg); }
                  50% { transform: rotate(14deg); }
                }
                @keyframes arm-push-right {
                  0%, 100% { transform: rotate(0deg) translateY(0); }
                  50% { transform: rotate(4deg) translateY(-1px); }
                }
                @keyframes bag-swing {
                  0%, 100% { transform: rotate(-8deg); }
                  50% { transform: rotate(8deg); }
                }
                @keyframes hair-swing {
                  0%, 100% { transform: rotate(-8deg); }
                  50% { transform: rotate(12deg); }
                }
              `}</style>

              {/* Minimalist Vector Animation Screen */}
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '360px',
                height: '130px',
                backgroundColor: '#FAF9F6',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-end',
                paddingBottom: '20px',
                boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.02)'
              }}>
                {/* Human Pushing Shopping Cart Container */}
                <div style={{
                  position: 'absolute',
                  bottom: '18px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  animation: 'clean-walk 4s linear infinite',
                  width: '120px'
                }}>
                  {/* Highly polished, clean outline vector of a human pushing a cart */}
                  <svg 
                    width="110" 
                    height="85" 
                    viewBox="0 0 110 85" 
                    style={{
                      animation: 'clean-bob 0.6s ease-in-out infinite'
                    }}
                  >
                    {/* Definitions for Gradients */}
                    <defs>
                      <linearGradient id="torso-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#a75d5d" />
                        <stop offset="100%" stopColor="#8c4747" />
                      </linearGradient>
                      <linearGradient id="bag-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#db2777" />
                      </linearGradient>
                    </defs>

                    {/* Left Leg (Far Leg, swings under the long skirt) */}
                    <g style={{ transformOrigin: '32px 48px', animation: 'leg-swing-left 1.2s ease-in-out infinite' }}>
                      <path d="M 32 66 L 27 76" fill="none" stroke="#fed7aa" strokeWidth="2.8" strokeLinecap="round" />
                      {/* Far Shoe (Mustard Sneaker with white sole and cap) */}
                      <path d="M 27 76 L 22 77 C 22 77, 23 80, 25 80 L 30 79 Z" fill="#c29948" stroke="#3f332a" strokeWidth="0.8" strokeLinejoin="round" />
                      <path d="M 22 77 Q 24 78 25 77 L 24 76 Z" fill="#ffffff" />
                      <line x1="22" y1="79.5" x2="30" y2="78.5" stroke="#ffffff" strokeWidth="1" />
                    </g>

                    {/* Right Leg (Near Leg, swings under the long skirt) */}
                    <g style={{ transformOrigin: '37px 48px', animation: 'leg-swing-right 1.2s ease-in-out infinite' }}>
                      <path d="M 37 66 L 42 76" fill="none" stroke="#fed7aa" strokeWidth="3.2" strokeLinecap="round" />
                      {/* Near Shoe (Mustard Sneaker with white sole and cap) */}
                      <path d="M 42 76 L 47 77 C 47 77, 46 80, 44 80 L 39 79 Z" fill="#c29948" stroke="#1e293b" strokeWidth="1" strokeLinejoin="round" />
                      <path d="M 47 77 Q 45 78 44 77 L 45 76 Z" fill="#ffffff" />
                      <line x1="42" y1="79.5" x2="47" y2="78.5" stroke="#ffffff" strokeWidth="1.2" />
                    </g>

                    {/* Long flowing Charcoal-Brown Skirt */}
                    <path 
                      d="M 30 45 L 39 45 C 39.5 50, 40.5 56, 41 66 L 27.5 66 C 28.5 56, 29.5 50, 30 45 Z" 
                      fill="#473c35" 
                      stroke="#1e293b" 
                      strokeWidth="1.2" 
                      strokeLinejoin="round" 
                    />

                    {/* Torso: Cozy Terracotta Speckled Sweater */}
                    <path 
                      d="M 33 19 C 35.5 19, 38.5 22, 38 29 C 37.5 35, 39.5 39, 39 45 L 30 45 C 29.5 39, 29.5 33, 29 28 C 29.5 23, 31 19, 33 19 Z" 
                      fill="url(#torso-gradient)" 
                      stroke="#1e293b" 
                      strokeWidth="1.2" 
                      strokeLinejoin="round" 
                    />
                    
                    {/* Sweater Ribbed Bottom Cuff and Speckles */}
                    <line x1="30" y1="45" x2="39" y2="45" stroke="#804040" strokeWidth="2.2" />
                    <circle cx="32" cy="27" r="0.6" fill="#ebd5b0" opacity="0.6" />
                    <circle cx="36" cy="31" r="0.6" fill="#ebd5b0" opacity="0.6" />
                    <circle cx="34" cy="37" r="0.6" fill="#ebd5b0" opacity="0.6" />
                    
                    {/* Neck */}
                    <path d="M 33 17 L 33 21 M 36 17 L 36 21" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />

                    {/* Head: Skin tone with mustard knit pom-pom beanie & swinging ponytail bun */}
                    <g>
                      {/* Face cheek/nose profile */}
                      <path d="M 38 12.5 Q 39.5 13.5 38.5 15" fill="none" stroke="#fed7aa" strokeWidth="1.2" />
                      {/* Head Circle */}
                      <circle cx="34.5" cy="13.5" r="4.2" fill="#fed7aa" />
                      
                      {/* Brown hair bun/low ponytail (Swings in opposite phase) */}
                      <g style={{ transformOrigin: '32px 16px', animation: 'hair-swing 1.2s ease-in-out infinite' }}>
                        <path d="M 32 16 C 30 17, 27 18, 26 21 C 25.5 24, 28 25, 29 23 C 30.5 21, 31 18, 32 16 Z" fill="#5c3d2e" />
                        <circle cx="31" cy="17.2" r="1.2" fill="#ebd5b0" />
                      </g>

                      {/* Mustard Knit Beanie Hat */}
                      <path d="M 31 13.5 C 31 9.5, 37.5 9, 38.5 13 C 39.5 16, 36.5 16.5, 35 15.5 C 33 14.5, 31.5 15, 31 13.5 Z" fill="#c29948" stroke="#3f332a" strokeWidth="0.8" />
                      {/* Beanie folded rim/cuff */}
                      <path d="M 31 13 C 33.5 11, 36 11, 38.5 13.5" fill="none" stroke="#c29948" strokeWidth="2.5" strokeLinecap="round" />
                      {/* Beanie Pom-pom */}
                      <circle cx="39" cy="9.5" r="1.5" fill="#ebd5b0" />
                    </g>

                    {/* Left Arm (Far Arm, holding swinging gift bag) */}
                    <g style={{ transformOrigin: '32.5px 24px', animation: 'arm-swing-left 1.2s ease-in-out infinite' }}>
                      <path d="M 32.5 24 L 26 34 L 30 43" fill="none" stroke="#8c4747" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      {/* Shopping Bag hanging from hand */}
                      <g style={{ transformOrigin: '30px 43px', animation: 'bag-swing 1.2s ease-in-out infinite' }}>
                        <path d="M 28 43 C 28 41, 32 41, 32 43" fill="none" stroke="#475569" strokeWidth="1.2" />
                        <rect x="25" y="45" width="10" height="12" rx="1.5" fill="url(#bag-gradient)" stroke="#db2777" strokeWidth="0.5" />
                        <line x1="30" y1="45" x2="30" y2="57" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
                      </g>
                    </g>

                    {/* Right Arm (Near Arm, extending forward to hold the cart handle) */}
                    <g style={{ transformOrigin: '35.5px 24px', animation: 'arm-push-right 1.2s ease-in-out infinite' }}>
                      <path d="M 35.5 24 L 43 32 L 48 41" fill="none" stroke="#a75d5d" strokeWidth="3.0" strokeLinecap="round" strokeLinejoin="round" />
                      {/* Hand/Cuff Circle */}
                      <circle cx="48" cy="41" r="2.2" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.2" />
                    </g>

                    {/* Shopping Cart Loaded Groceries Content */}
                    {/* Pink Paper bag */}
                    <g>
                      <rect x="64" y="40" width="11" height="15" rx="1.2" fill="#ec4899" opacity="0.95" />
                      <path d="M 67 40 C 67 36, 72 36, 72 40" fill="none" stroke="#ffffff" strokeWidth="1.0" />
                    </g>
                    {/* Yellow Sack Bag */}
                    <path d="M 74 41 L 85 43 L 83 58 L 73 56 Z" fill="#facc15" opacity="0.9" />
                    <circle cx="78" cy="50" r="3" fill="#22c55e" />
                    {/* Red Strawberry Bag */}
                    <path d="M 59 44 L 66 43 L 64 59 L 59 58 Z" fill="#ef4444" />
                    <circle cx="61.5" cy="49" r="0.8" fill="#ffffff" />
                    <circle cx="63.5" cy="53" r="0.8" fill="#ffffff" />
                    {/* Leafy Green vegetables */}
                    <circle cx="68" cy="54" r="5.5" fill="#4ade80" />
                    <circle cx="72.5" cy="55.2" r="6" fill="#22c55e" />
                    <path d="M 72.5 55.2 Q 72.5 51.2 70.5 50.2" fill="none" stroke="#ffffff" strokeWidth="0.8" />
                    {/* Striped Watermelon */}
                    <circle cx="77.5" cy="56.5" r="6.2" fill="#15803d" />
                    <path d="M 74.5 52.5 Q 77.5 56.5 80.5 52.5 M 73.5 56.5 Q 77.5 57.5 81.5 56.5 M 74.5 60.5 Q 77.5 58.5 80.5 60.5" fill="none" stroke="#4ade80" strokeWidth="1.2" />
                    {/* Yellow liquid bottle with red cap */}
                    <rect x="80.5" y="47.2" width="6.5" height="12.2" rx="1.2" fill="#fef08a" />
                    <rect x="82.2" y="45.2" width="3.2" height="2.2" fill="#ef4444" />
                    <rect x="80.5" y="51.2" width="6.5" height="4.2" fill="#ef4444" />

                    {/* Floating Item 1: Gift box floating above cart */}
                    <g style={{ animation: 'float-item 1.5s ease-in-out infinite', transformOrigin: '68px 24px' }}>
                      <rect x="65" y="16" width="10" height="10" rx="1.5" fill="#f59e0b" />
                      <line x1="70" y1="16" x2="70" y2="26" stroke="#fff" strokeWidth="1.5" />
                      <line x1="65" y1="21" x2="75" y2="21" stroke="#fff" strokeWidth="1.5" />
                    </g>
                    
                    {/* Floating Item 2: Star above cart */}
                    <g style={{ animation: 'float-item 2s ease-in-out infinite', animationDelay: '0.5s', transformOrigin: '82px 14px' }}>
                      <path d="M82 10 L84 13 L87 13 L85 15 L86 18 L82 16 L78 18 L79 15 L77 13 L80 13 Z" fill="#10b981" />
                    </g>
                    
                    {/* Shopping Cart Basket (Slate outline) */}
                    <path 
                      d="M58 38 L88 38 L82 62 L62 62 Z" 
                      fill="none" 
                      stroke="#1e293b" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                    {/* Inner wire meshes (Clean minimalist lines) */}
                    <path d="M66 38 L66 62 M74 38 L74 62 M82 38 L80 62 M60 46 L86 46 M60 54 L84 54" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    {/* Cart Handle & Connector Frame */}
                    <path d="M58 38 L54 38 M54 38 L48 42 M62 62 L78 62 M78 62 L82 72 M62 62 L60 72" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Cart Wheels (Spinning) */}
                    <g style={{ transformOrigin: '60px 72px', animation: 'wheel-spin 0.8s linear infinite' }}>
                      <circle cx="60" cy="72" r="5" fill="#475569" />
                      <circle cx="60" cy="72" r="2.2" fill="#fff" />
                    </g>
                    <g style={{ transformOrigin: '82px 72px', animation: 'wheel-spin 0.8s linear infinite' }}>
                      <circle cx="82" cy="72" r="5" fill="#475569" />
                      <circle cx="82" cy="72" r="2.2" fill="#fff" />
                    </g>
                  </svg>
                </div>
                
                {/* Track Ground line */}
                <div style={{
                  position: 'absolute',
                  bottom: '8px',
                  width: '100%',
                  height: '2px',
                  backgroundColor: '#e2e8f0'
                }} />
              </div>

              {/* Modern Linear Progress Bar */}
              <div style={{
                width: '100%',
                maxWidth: '260px',
                height: '4px',
                backgroundColor: '#f1f5f9',
                borderRadius: '2px',
                overflow: 'hidden',
                marginTop: '-0.5rem'
              }}>
                <div style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--primary), #60a5fa)',
                  borderRadius: '2px',
                  animation: 'pulse-bar 3s ease-in-out infinite'
                }} />
              </div>

              {/* Status Info */}
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', margin: 0, fontFamily: 'Outfit, sans-serif' }}>
                  Authenticating Secure Session
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.35rem 0 0 0', lineHeight: '1.25rem' }}>
                  Setting up your shopping dashboard. Please wait...
                </p>
              </div>
            </div>
          )}
      </div>
    </div>
  </div>
  );
}
