// // src/components/AdminLayout.js
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../components.css';

// function AdminLayout({ user, onLogout, children, activePage = 'dashboard' }) {
//   const navigate = useNavigate();

//   const menuItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/admin' },
//     { id: 'users', label: 'User Management', icon: '👥', path: '/users' },
//     { id: 'performance', label: 'View Performance', icon: '📈', path: '/performance' },
//   ];

//   return (
//     <div className="admin-container" style={{ direction: 'ltr' }}>
//       <div className="admin-header">
//         <div className="header-left">
//           <h1>NAVTTC Admin</h1>
//         </div>
//         <div className="admin-info">
//           <span>Welcome, {user?.name || 'Admin'}</span>
//           <button className="btn-logout" onClick={onLogout}
//             style={{
//       fontSize: '18px',  
//       padding: '12px 24px',  
        
//     }}>
//             Logout
//           </button>
//         </div>
//       </div>

//       <div className="admin-content">
//         <div className="sidebar">
//           <h3>Admin Panel</h3>
//           <ul>
//             {menuItems.map((item) => (
//               <li
//                 key={item.id}
//                 className={activePage === item.id ? 'active' : ''}
//                 onClick={() => navigate(item.path)}
//               >
//                 <span className="menu-icon">{item.icon}</span>
//                 <span className="menu-label">{item.label}</span>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="sidebar-spacer"></div>

//         <div className="main-content" style={{ 
//           direction: 'ltr',
//           overflowY: 'auto',
//           height: 'calc(100vh - 80px)',
//           padding: '20px',
//           marginLeft: '10px', 
//         }}>
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminLayout;









// src/components/AdminLayout.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../components.css';

function AdminLayout({ user, onLogout, children, activePage = 'dashboard' }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/admin' },
    { id: 'users', label: 'User Management', icon: '👥', path: '/users' },
    { id: 'performance', label: 'View Performance', icon: '📈', path: '/performance' },
  ];

  // Remove any authentication checks here - that's handled by ProtectedRoute

  const handleLogout = () => {
    onLogout();
    navigate('/', { replace: true }); // Add replace: true
  };

  return (
    <div className="admin-container" style={{ direction: 'ltr' }}>
      <div className="admin-header">
        <div className="header-left">
          <h1>NAVTTC Admin</h1>
        </div>
        <div className="admin-info">
          <span>Welcome, {user?.name || 'Admin'}</span>
          <button 
            className="btn-logout" 
            onClick={handleLogout}
            style={{
              fontSize: '18px',  
              padding: '12px 24px',  
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="sidebar">
          <h3>Admin Panel</h3>
          <ul>
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={activePage === item.id ? 'active' : ''}
                onClick={() => {
                  // Use replace: true for navigation within admin section
                  if (location.pathname !== item.path) {
                    navigate(item.path, { replace: true });
                  }
                }}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-spacer"></div>

        <div 
          className="main-content" 
          style={{ 
            direction: 'ltr',
            overflowY: 'auto',
            height: 'calc(100vh - 80px)',
            padding: '20px',
            marginLeft: '10px', 
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;