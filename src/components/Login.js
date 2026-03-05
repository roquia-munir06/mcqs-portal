// // // Login.js
// // import React, { useState } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import { useLanguage } from '../context/LanguageContext';
// // import dataStorage from '../utils/dataStorage';
// // import '../components.css';
// // import logo from '../assets/logo.jpeg';

// // function Login({ onLogin }) {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [error, setError] = useState('');
// //   const navigate = useNavigate();
  
// //   const { t, isRTL } = useLanguage();

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     setError('');

// //     // Get user from dataStorage
// //     const user = dataStorage.getUserByEmail(email);
    
// //     if (user && user.password === password) {
// //       // Save current user to localStorage for session
// //       localStorage.setItem('currentUser', JSON.stringify(user));
// //       localStorage.setItem('isLoggedIn', 'true');
      
// //       // Update last active time
// //       dataStorage.updateUser(user.id, { lastActive: new Date().toISOString() });
      
// //       // Update onLogin with user data
// //       if (onLogin) onLogin(user);
      
// //       // Navigate based on role
// //       if (user.role === 'admin') {
// //         navigate('/admin');
// //       } else {
// //         navigate('/dashboard');
// //       }
// //     } else {
// //       setError(isRTL ? 'غلط ای میل یا پاس ورڈ' : 'Invalid email or password');
// //     }
// //   };

// //   return (
// //     <div className="login-container">
// //       <div className="login-card">
// //          <div className="logo-container">
// //           <img 
// //             src={logo}
// //             alt="Logo" 
// //             className="logo-circle" // Changed class name
// //           />
// //           </div>
// //         <h2>{t('login')}</h2>
        
// //         <form onSubmit={handleSubmit}>
// //           <div className="form-group">
// //             <label>{t('email')}</label>
// //             <input
// //               type="email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               placeholder="example@gmail.com"
// //               required
// //               className={isRTL ? 'urdu-input' : ''}
// //             />
// //           </div>

// //           <div className="form-group">
// //             <label>{t('password')}</label>
// //             <input
// //               type="password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               placeholder="••••••••"
// //               required
// //               className={isRTL ? 'urdu-input' : ''}
// //             />
// //           </div>

// //           {error && <div className="error-message">{error}</div>}
// // <div style={{ marginTop: '20px' }}></div>
// //           <button 
// //   type="submit"   
// //   className="btn-primary center-button"
// //   style={{
// //     backgroundColor: '#3f8858',
// //     borderColor: '#50C878',
// //     color: 'white'
// //   }}
// // >
// //   {t('loginButton')}
// // </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Login;







// import React, { useState,useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useLanguage } from '../context/LanguageContext';
// import dataStorage from '../utils/dataStorage';
// import '../components.css';
// import logo from '../assets/logo.jpeg';

// function Login({ onLogin, users }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
  
//   const { t, isRTL } = useLanguage();

//  useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       const user = JSON.parse(savedUser);
//       navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
//     }
//   }, [navigate]);


//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');

//     // Get user from users prop (passed from App.js)
//     const user = users.find(u => u.email === email && u.password === password);
    
//     if (user) {
//       // Save current user to localStorage for session
//       localStorage.setItem('user', JSON.stringify(user));
//       localStorage.setItem('isLoggedIn', 'true');
      
//       // Update last active time
//       dataStorage.updateUser(user.id, { lastActive: new Date().toISOString() });
      
//       // Update onLogin with user data
//       if (onLogin) onLogin(user);
      
//       // Navigate based on role
//       if (user.role === 'admin') {
//         navigate('/admin', { replace: true });
//       } else {
//         navigate('/dashboard', { replace: true });
//       }
//     } else {
//       setError(isRTL ? 'غلط ای میل یا پاس ورڈ' : 'Invalid email or password');
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//          <div className="logo-container">
//           <img 
//             src={logo}
//             alt="Logo" 
//             className="logo-circle"
//           />
//           </div>
//         <h2>{t('login')}</h2>
        
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>{t('email')}</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="example@gmail.com"
//               required
//               className={isRTL ? 'urdu-input' : ''}
//             />
//           </div>

//           <div className="form-group">
//             <label>{t('password')}</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="••••••••"
//               required
//               className={isRTL ? 'urdu-input' : ''}
//             />
//           </div>

//           {error && <div className="error-message">{error}</div>}
// <div style={{ marginTop: '20px' }}></div>
//           <button 
//   type="submit"   
//   className="btn-primary center-button"
//   style={{
//     backgroundColor: '#3f8858',
//     borderColor: '#50C878',
//     color: 'white'
//   }}
// >
//   {t('loginButton')}
// </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;


// Updated Login component
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import dataStorage from '../utils/dataStorage';
import '../components.css';
import logo from '../assets/logo.jpeg';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
    
    // Load users from dataStorage
    const allUsers = dataStorage.getAllUsers();
    setUsers(allUsers);
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Find user in the loaded users array
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      // Save current user to localStorage for session
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('isLoggedIn', 'true');
      
      // Update last active time
      dataStorage.updateUser(user.id, { lastActive: new Date().toISOString() });
      
      // Update onLogin with user data
      if (onLogin) onLogin(user);
      
      // Navigate based on role
      if (user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } else {
      setError(isRTL ? 'غلط ای میل یا پاس ورڈ' : 'Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-container">
          <img 
            src={logo}
            alt="Logo" 
            className="logo-circle"
          />
        </div>
        <h2>{t('login')}</h2>
        
        <form onSubmit={handleSubmit}>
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

          {error && <div className="error-message">{error}</div>}
          <div style={{ marginTop: '20px' }}></div>
          
          <button 
            type="submit"   
            className="btn-primary center-button"
            style={{
              backgroundColor: '#3f8858',
              borderColor: '#50C878',
              color: 'white'
            }}
          >
            {t('loginButton')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;