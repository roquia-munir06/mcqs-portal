import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import '../components.css';
import logo from '../assets/logo.jpeg'; // Changed from navttcLogo.png to logo.jpeg

function Signup({ onSignup }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Use language context
  const { t, isRTL } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t('confirmPassword') === 'پاس ورڈ کی تصدیق کریں' ? 'پاس ورڈ مماثل نہیں ہیں' : 'Passwords do not match');
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role,
      selectedCategory: null,
      testsTaken: [],
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      lastTestDate: null
    };

    onSignup(newUser);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
         <div className="logo-container">
          <img 
            src={logo} // Changed from navttcLogo to logo
            alt="Logo" // Changed alt text
            className="logo-circle" // Same class as Login.js
          />
        </div>
        <h2>{t('signup')}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('name')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('name') === 'نام' ? "اپنا نام درج کریں" : "Enter your name"}
              required
              className={isRTL ? 'urdu-input' : ''}
            />
          </div>

          <div className="form-group">
            <label>{t('email')}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              required
              className={isRTL ? 'urdu-input' : ''}
            />
          </div>

          <div className="form-group">
            <label>{t('password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className={isRTL ? 'urdu-input' : ''}
            />
          </div>

          <div className="form-group">
            <label>{t('confirmPassword')}</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              className={isRTL ? 'urdu-input' : ''}
            />
          </div>

          {/* <div className="form-group">
            <label>{t('selectRole')}</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className={isRTL ? 'urdu-input' : ''}
            >
              <option value="user">{t('user')}</option>
              <option value="admin">{t('admin')}</option>
            </select>
          </div> */}

          {error && <div className="error-message">{error}</div>}
<div style={{ marginTop: '20px' }}></div>
          <button type="submit" className="btn-primary">
            {t('signupButton')}
          </button>
        </form>

        <div className="signup-footer">
          <p>
            {t('haveAccount')}{' '}
            <Link to="/login">{t('loginButton')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;