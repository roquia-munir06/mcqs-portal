// // AdminDashboard.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import AdminLayout from './AdminLayout';
// import { ALL_CATEGORIES_DATA } from '../data/allCategories';
// import dataStorage from '../utils/dataStorage';
// import '../components.css';

// function AdminDashboard({ user, onLogout, allCategoriesData = ALL_CATEGORIES_DATA }) {
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     activeUsers: 0,
//     testsCompleted: 0,
//     inProgress: 0
//   });

//   useEffect(() => {
//     loadStatistics();
//   }, []);

//   const loadStatistics = () => {
//     const allData = dataStorage.getAllData();
//     const users = allData.users || [];
//     const testResults = allData.testResults || [];
    
//     // Calculate active users (last 24 hours)
//     const activeUsers = users.filter(u => {
//       if (!u.lastActive) return false;
//       const lastActiveTime = new Date(u.lastActive).getTime();
//       const now = Date.now();
//       return (now - lastActiveTime) < (24 * 60 * 60 * 1000); // 24 hours
//     }).length;

//     // Calculate users currently taking tests
//     const inProgress = 0; // You can implement this based on your logic

//     setStats({
//       totalUsers: users.length,
//       activeUsers: activeUsers,
//       testsCompleted: testResults.length,
//       inProgress: inProgress
//     });
//   };

//  const handleAddQuestion = (categoryId) => {
//   navigate(`/add-question/${categoryId}`);
// };
//   // Get all categories from ALL_CATEGORIES_DATA
//   const getAllCategories = () => {
//     return Object.keys(allCategoriesData).map(categoryId => ({
//       id: categoryId,
//       name: allCategoriesData[categoryId].name,
//       urduName: allCategoriesData[categoryId].urduName,
//       questionCount: allCategoriesData[categoryId].questionCount || allCategoriesData[categoryId].questions.length,
//       icon: allCategoriesData[categoryId].icon || '📋'
//     }));
//   };

//   const ADMIN_CATEGORIES = getAllCategories();

//   return (
//     <AdminLayout user={user} onLogout={onLogout} activePage="dashboard">
//       <div className="dashboard-stats">
//         <div className="stat-card">
//           <h3>Total Users</h3>
//           <p className="stat-number">{stats.totalUsers}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Active Users</h3>
//           <p className="stat-number">{stats.activeUsers}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Tests Completed</h3>
//           <p className="stat-number">{stats.testsCompleted}</p>
//         </div>
//         <div className="stat-card">
//           <h3>In Progress</h3>
//           <p className="stat-number">{stats.inProgress}</p>
//         </div>
//       </div>

//       <div className="categories-section">
//         <h2>Manage Questions by Category</h2>
//         <div className="categories-grid">
//           {ADMIN_CATEGORIES.map(category => (
//             <div key={category.id} className="category-card admin">
//               <div className="category-icon">{category.icon}</div>
//               <h3>{category.name}</h3>
//               <p>Questions: {category.questionCount}</p>
//               <button 
//                 className="btn-manage"
//                 onClick={() => handleAddQuestion(category.id)}
//               >
//                 Add/Manage Questions
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

// export default AdminDashboard;









// AdminDashboard.js - UPDATED
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { ALL_CATEGORIES_DATA } from '../data/allCategories';
import dataStorage from '../utils/dataStorage';
import '../components.css';

function AdminDashboard({ user, onLogout, allCategoriesData = ALL_CATEGORIES_DATA }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    testsCompleted: 0,
    inProgress: 0
  });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = () => {
    const allData = dataStorage.getAllData();
    const users = allData.users || [];
    const testResults = allData.testResults || [];
    
    // Calculate active users (last 24 hours)
    const activeUsers = users.filter(u => {
      if (!u.lastActive) return false;
      const lastActiveTime = new Date(u.lastActive).getTime();
      const now = Date.now();
      return (now - lastActiveTime) < (24 * 60 * 60 * 1000);
    }).length;

    setStats({
      totalUsers: users.length,
      activeUsers: activeUsers,
      testsCompleted: testResults.length,
      inProgress: 0
    });
  };

  const handleAddQuestion = (categoryId) => {
    navigate(`/add-question/${categoryId}`, { replace: true }); // Add replace: true
  };

  const getAllCategories = () => {
    return Object.keys(allCategoriesData).map(categoryId => ({
      id: categoryId,
      name: allCategoriesData[categoryId].name,
      urduName: allCategoriesData[categoryId].urduName,
      questionCount: allCategoriesData[categoryId].questionCount || 
                   (allCategoriesData[categoryId].questions ? allCategoriesData[categoryId].questions.length : 0),
      icon: allCategoriesData[categoryId].icon || '📋'
    }));
  };

  const ADMIN_CATEGORIES = getAllCategories();

  return (
    <AdminLayout user={user} onLogout={onLogout} activePage="dashboard">
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Active Users</h3>
          <p className="stat-number">{stats.activeUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Tests Completed</h3>
          <p className="stat-number">{stats.testsCompleted}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{stats.inProgress}</p>
        </div>
      </div>

      <div className="categories-section">
        <h2>Manage Questions by Category</h2>
        <div className="categories-grid">
          {ADMIN_CATEGORIES.map(category => (
            <div key={category.id} className="category-card admin">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>Questions: {category.questionCount}</p>
              <button 
                className="btn-manage"
                onClick={() => handleAddQuestion(category.id)}
              >
                Add/Manage Questions
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;