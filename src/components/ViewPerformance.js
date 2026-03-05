import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import dataStorage from '../utils/dataStorage';
import { ALL_CATEGORIES_DATA } from '../data/allCategories';
import '../components.css';

function ViewPerformance({ user: currentUser, onLogout }) {
  const [testResults, setTestResults] = useState([]);
  const [users, setUsers] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

 const loadData = () => {
    const allData = dataStorage.getAllData();
    setTestResults(allData.testResults || []);
    setUsers(allData.users || []);
  };

  // Get categories from ALL_CATEGORIES_DATA
  const getCategories = () => {
    return Object.keys(ALL_CATEGORIES_DATA).map(categoryId => ({
      id: categoryId,
      name: ALL_CATEGORIES_DATA[categoryId].name,
      urduName: ALL_CATEGORIES_DATA[categoryId].urduName
    }));
  };

  const categories = getCategories();

  // Define getCategoryName function
  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    if (category) return category.name;
    
    if (ALL_CATEGORIES_DATA[categoryId]) {
      return ALL_CATEGORIES_DATA[categoryId].name;
    }
    
    return categoryId;
  };

  

  // Combine test results with user info
  const combinedResults = testResults.map(result => {
    const user = users.find(u => u.id === result.userId);
    
    return {
      ...result,
      userName: user?.name || 'Unknown User',
      userEmail: user?.email || 'N/A',
      userProfession: result.categoryName || getCategoryName(result.category)
    };
  });

  // Filter results
  const filteredResults = combinedResults.filter(result => {
    const matchesCategory = filterCategory === 'all' || result.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || result.status === filterStatus;
    
    // Check search term
    if (searchTerm === '') {
      return matchesCategory && matchesStatus;
    }
    
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      (result.userName && result.userName.toLowerCase().includes(searchLower)) ||
      (result.userEmail && result.userEmail.toLowerCase().includes(searchLower)) ||
      (result.categoryName && result.categoryName.toLowerCase().includes(searchLower)) ||
      (result.category && getCategoryName(result.category).toLowerCase().includes(searchLower));
    
    return matchesCategory && matchesStatus && matchesSearch;
  });

  

 

  const calculateStats = () => {
    if (filteredResults.length === 0) return null;
    
    const totalScore = filteredResults.reduce((sum, r) => sum + (r.score || 0), 0);
    const totalPossible = filteredResults.reduce((sum, r) => sum + (r.total || 0), 0);
    const averagePercentage = totalPossible > 0 ? (totalScore / totalPossible) * 100 : 0;
    const passedCount = filteredResults.filter(r => r.status === 'Passed').length;
    const failedCount = filteredResults.filter(r => r.status === 'Failed').length;
    
    return {
      averageScore: `${totalScore}/${totalPossible}`,
      averagePercentage: averagePercentage.toFixed(1),
      passedCount,
      failedCount,
      passRate: filteredResults.length > 0 ? ((passedCount / filteredResults.length) * 100).toFixed(1) : '0.0'
    };
  };

  const stats = calculateStats();

  return (
    <AdminLayout user={currentUser} onLogout={onLogout} activePage="performance">
      <div style={{...styles.container, padding: '10px'}}>
        <div style={styles.header}>
          <h2>View Performance</h2>
                  </div>
        
        
        {/* Stats Overview */}
        {stats && (
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Average Score</h3>
              <p style={styles.statValue}>{stats.averageScore}</p>
              <p style={styles.statSubtext}>{stats.averagePercentage}%</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Passed</h3>
              <p style={{...styles.statValue, ...styles.passedText}}>{stats.passedCount}</p>
              <p style={styles.statSubtext}>({stats.passRate}%)</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Failed</h3>
              <p style={{...styles.statValue, ...styles.failedText}}>{stats.failedCount}</p>
              <p style={styles.statSubtext}>{filteredResults.length > 0 ? ((stats.failedCount / filteredResults.length) * 100).toFixed(1) : '0.0'}%</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Total Tests</h3>
              <p style={styles.statValue}>{filteredResults.length}</p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search by name, email, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          
          <div style={styles.filterContainer}>
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)}
              style={styles.select}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          
          <div style={styles.filterContainer}>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              style={styles.select}
            >
              <option value="all">All Status</option>
              <option value="Passed">Passed</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

       

        {/* Tests by Category Chart */}
        <div style={styles.chartSection}>
          <h3 style={styles.chartTitle}>Tests by Category</h3>
          <div style={styles.chart}>
            {categories.map(cat => {
              const categoryTests = testResults.filter(r => r.category === cat.id);
              const categoryPercentage = testResults.length > 0 
                ? (categoryTests.length / testResults.length) * 100 
                : 0;
              
              return (
                <div key={cat.id} style={styles.chartRow}>
                  <div style={styles.chartLabel}>
                    {cat.name} ({categoryTests.length})
                  </div>
                  <div style={styles.chartBarTrack}>
                    <div 
                      style={{
                        ...styles.chartBarFill,
                        width: `${categoryPercentage}%`
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

// FIXED STYLES - Changed to make everything scrollable properly
// FIXED STYLES - Update the styles object in ViewPerformance.js
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    height: 'calc(100vh - 120px)',
    overflow: 'hidden',
  },
  header: {
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '15px',
    marginBottom: '20px',
    flexShrink: 0,
  },
  statCard: {
    background: 'white',
    padding: '15px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  filters: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
    alignItems: 'center',
    flexShrink: 0,
  },
  statTitle: {
    margin: '0 0 10px 0',
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },
  statValue: {
    margin: '0 0 5px 0',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  passedText: {
    color: '#27ae60',
  },
  failedText: {
    color: '#e74c3c',
  },
  statSubtext: {
    fontSize: '12px',
    color: '#666',
    margin: 0,
  },
  searchContainer: {
    flex: 1,
    minWidth: '250px',
  },
  searchInput: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  filterContainer: {
    display: 'flex',
    gap: '8px',
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    background: 'white',
    cursor: 'pointer',
    minWidth: '150px',
  },

  sortIcon: {
    marginLeft: '5px',
    fontSize: '10px',
    display: 'inline-block',
  },
  passedRow: {
    backgroundColor: 'rgba(39, 174, 96, 0.03)',
  },
  failedRow: {
    backgroundColor: 'rgba(231, 76, 60, 0.03)',
  },
  userCell: {
    minWidth: '120px',
  },
  userName: {
    fontWeight: '500',
    color: '#2c3e50',
    fontSize: '13px',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
  },
  emailCell: {
    fontSize: '12px',
    color: '#777',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
    maxWidth: '180px',
  },
  categoryCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 8px',
    backgroundColor: '#f0f7ff',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#3498db',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
    minHeight: '35px',
  },
  icon: {
    fontSize: '14px',
    flexShrink: 0,
  },
  scoreCell: {
    fontWeight: '600',
    color: '#2c3e50',
    fontSize: '13px',
    textAlign: 'center',
  },
  progressContainer: {
    position: 'relative',
    width: '100px',
    height: '20px',
    backgroundColor: '#e9ecef',
    borderRadius: '10px',
    overflow: 'hidden',
    margin: '0 auto',
  },
  progressBar: {
    height: '100%',
    transition: 'width 0.3s ease',
  },
  passedProgress: {
    backgroundColor: '#2ecc71',
  },
  failedProgress: {
    backgroundColor: '#e74c3c',
  },
  progressText: {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    fontWeight: '600',
    color: 'white',
    textShadow: '0 1px 1px rgba(0,0,0,0.2)',
  },
  passedBadge: {
    padding: '6px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-block',
    backgroundColor: '#d4edda',
    color: '#155724',
    whiteSpace: 'nowrap',
    textAlign: 'center',
    minWidth: '70px',
  },
  failedBadge: {
    padding: '6px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-block',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    whiteSpace: 'nowrap',
    textAlign: 'center',
    minWidth: '70px',
  },
  noResults: {
    padding: '40px',
    textAlign: 'center',
    color: '#6c757d',
    fontStyle: 'italic',
    fontSize: '14px',
  },
  chartSection: {
  background: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  marginBottom: '10px',
  flexShrink: 0,
   minHeight: '200px', // Minimum height
  maxHeight: 'calc(100vh - 400px)', // Dynamic max height
  overflowY: 'auto', // Make the entire section scrollable
  flex: 1,
},
  chartTitle: {
    margin: '0 0 15px 0',
    fontSize: '16px',
    color: '#2c3e50',
  },
  chart: {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  paddingRight: '10px',
},

chartRow: {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  minHeight: '20px', // Changed from 10px to 30px for better spacing
},
  chartLabel: {
    width: '200px',
    fontSize: '13px',
    color: '#495057',
    flexShrink: 0,
  },
  chartBarTrack: {
    flex: 1,
    height: '12px',
    backgroundColor: '#e9ecef',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  chartBarFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: '6px',
  },
};

export default ViewPerformance;