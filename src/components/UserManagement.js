import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import dataStorage from '../utils/dataStorage';
import '../components.css';

function UserManagement({ user: currentUser, onLogout }) {
  const [users, setUsers] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allData = dataStorage.getAllData();
    setUsers(allData.users || []);
    setTestResults(allData.testResults || []);
  };

  const safeUsers = Array.isArray(users) ? users : [];
  const safeTestResults = Array.isArray(testResults) ? testResults : [];
  

  
  // Calculate stats
  const userTestsCompleted = safeTestResults.length;
  
  const activeUsers = safeUsers.filter(u => {
    if (!u.lastActive) return false;
    const lastActiveTime = new Date(u.lastActive).getTime();
    const now = Date.now();
    return (now - lastActiveTime) < (24 * 60 * 60 * 1000);
  }).length;
  
  // Find users who have tests in progress (logged in within last 30 mins but not completed test recently)
  const usersInProgress = safeUsers.filter(user => {
    if (user.role === 'admin') return false;
    
    const hasRecentTest = safeTestResults.some(result => 
      result.userId === user.id && 
      (Date.now() - new Date(result.submittedAt).getTime()) < 30 * 60 * 1000
    );
    
    const isRecentlyActive = user.lastActive && 
      (Date.now() - new Date(user.lastActive).getTime()) < 30 * 60 * 1000;
    
    return isRecentlyActive && !hasRecentTest;
  }).length;

  const filteredUsers = safeUsers.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });


  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      const data = dataStorage.getAllData();
      
      // Remove user
      const updatedUsers = data.users.filter(u => u.id !== userToDelete.id);
      
      // Remove user's test results
      const updatedTestResults = data.testResults.filter(tr => tr.userId !== userToDelete.id);
      
      // Save updated data
      dataStorage.saveData({
        users: updatedUsers,
        testResults: updatedTestResults,
        lastUpdated: new Date().toISOString()
      });
      
      // Reload data
      loadData();
      setShowDeleteModal(false);
      setUserToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setUserToDelete(null);
  };

  const getRoleDisplay = (role) => {
    return role === 'admin' ? 'Admin' : 'User';
  };

  const getCategoryDisplay = (user) => {
    const categories = {
      driver: 'Driver',
      plumber: 'Plumber',
      electrician: 'Electrician',
      mason: 'Mason',
      carpenter: 'Carpenter',
      welder: 'Welder'
    };
    
    if (!user) return 'Not specified';
    
    if (user.selectedCategory) {
      return categories[user.selectedCategory] || user.selectedCategory;
    }
    
    if (user.testsTaken && user.testsTaken.length > 0) {
      const latestTest = user.testsTaken[user.testsTaken.length - 1];
      return categories[latestTest.category] || latestTest.category;
    }
    
    if (user.category) {
      return categories[user.category] || user.category;
    }
    
    return 'Not taken any test';
  };

  // Get user's test performance summary
  const getUserTestSummary = (userId) => {
    const userResults = safeTestResults.filter(result => result.userId === userId);
    
    if (userResults.length === 0) {
      return {
        testsTaken: 0,
        lastScore: 'N/A',
        status: 'No tests',
        lastDate: 'N/A'
      };
    }
    
    const latestResult = userResults[userResults.length - 1];
    const passedTests = userResults.filter(r => r.status === 'Passed').length;
    
    return {
      testsTaken: userResults.length,
      lastScore: `${latestResult.score}/${latestResult.total}`,
      percentage: `${latestResult.percentage.toFixed(1)}%`,
      status: latestResult.status,
      lastDate: new Date(latestResult.submittedAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      passedRate: `${Math.round((passedTests / userResults.length) * 100)}%`
    };
  };

  return (
    <AdminLayout user={currentUser} onLogout={onLogout} activePage="users">
      {/* Main content goes here as children */}
      <div className="content-header">
        <h2>User Management</h2>
            </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{safeUsers.length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Users</h3>
          <p className="stat-number">{activeUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Tests Completed</h3>
          <p className="stat-number">{userTestsCompleted}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{usersInProgress}</p>
        </div>
      </div>

      {/* Combined Search and Filter Row */}
      <div className="user-management-controls">
        <div className="controls-row">
          <div className="search-box compact">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-box">
            <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
              <option value="all">All Roles</option>
              <option value="user">Users</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Category</th>
              <th>Tests Taken</th>
              <th>Last Score</th>
              <th>Status</th>
              <th>Last Test Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => {
              const testSummary = getUserTestSummary(user.id);
              
              return (
                <tr key={user.id}>
                  <td>{user.name || 'Unknown'}</td>
                  <td>{user.email || 'No email'}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {getRoleDisplay(user.role)}
                    </span>
                  </td>
                  <td>{getCategoryDisplay(user)}</td>
                 
                 
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <strong>{testSummary.testsTaken}</strong>
                      {testSummary.testsTaken > 0 && (
                        <span style={{ fontSize: '12px', color: '#666' }}>
                          ({testSummary.passedRate})
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    {testSummary.testsTaken > 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <strong>{testSummary.lastScore}</strong>
                        <span style={{ fontSize: '12px', color: '#666' }}>
                          {testSummary.percentage}
                        </span>
                      </div>
                    ) : (
                      'N/A'
                    )}
                  </td>
                  <td>
                    {testSummary.status !== 'No tests' ? (
                      <span className={`status-badge ${testSummary.status === 'Passed' ? 'passed' : 'failed'}`}>
                        {testSummary.status}
                      </span>
                    ) : (
                      <span style={{ color: '#999', fontSize: '12px' }}>
                        No tests
                      </span>
                    )}
                  </td>
                  <td>{testSummary.lastDate}</td>
                  <td>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteClick(user)}
                      disabled={user.role === 'admin' && safeUsers.filter(u => u.role === 'admin').length <= 1}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredUsers.length === 0 && (
          <div className="no-results">
            No users found
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Deletion</h3>
            <p>
              {`Are you sure you want to delete user "${userToDelete?.name}"?`}
            </p>
            <p style={{ fontSize: '14px', color: '#e74c3c', marginTop: '10px' }}>
              This will also delete all test results for this user.
            </p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn-confirm-delete" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default UserManagement;
