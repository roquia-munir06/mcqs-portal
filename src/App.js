// // src/App.js
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
// import { LanguageProvider } from './context/LanguageContext';
// import Header from './components/Header'; // ← Add this import
// import LanguageSelection from './components/LanguageSelection';
// import Login from './components/Login';
// import Signup from './components/Signup';
// import Dashboard from './components/Dashboard';
// import AdminDashboard from './components/AdminDashboard';
// import UserTest from './components/UserTest';
// import AddQuestion from './components/AddQuestion';
// import ViewPerformance from './components/ViewPerformance';
// import UserManagement from './components/UserManagement';
// import { ALL_CATEGORIES_DATA } from './data/allCategories';
// import './App.css';

// // ... keep all your existing code for helper functions and route guards ...

// function App() {
//   const [user, setUser] = useState(() => {
//     const savedUser = localStorage.getItem('user');
//     return savedUser ? JSON.parse(savedUser) : null;
//   });
//   const [appData, setAppData] = useState({
//     users: [],
//     questions: initialQuestions,
//     testResults: []
//   });
//   const [loading, setLoading] = useState(true);

//   // ... keep all your existing useEffect and functions ...

//   if (loading) {
//     return <div className="loading">Loading...</div>;
//   }

//   return (
//     <LanguageProvider>
//       <Router>
//         <div className="App">
//           {/* Add Header here - it will show on all pages */}
//           {user && <Header />} {/* Only show header when user is logged in */}
          
//           <Routes>
//             {/* Public routes - no header on these pages */}
//             <Route path="/" element={
//               <PublicRoute>
//                 <LanguageSelection />
//               </PublicRoute>
//             } />
            
//             <Route path="/login" element={
//               <PublicRoute>
//                 <Login onLogin={handleLogin} users={appData.users || []} />
//               </PublicRoute>
//             } />
            
//             <Route path="/signup" element={
//               <PublicRoute>
//                 <Signup onSignup={addUser} />
//               </PublicRoute>
//             } />
            
//             {/* Protected routes - will show header */}
//             <Route path="/dashboard" element={
//               <ProtectedRoute>
//                 <Dashboard 
//                   user={user} 
//                   onLogout={handleLogout} 
//                   questions={appData.questions} 
//                   allCategoriesData={ALL_CATEGORIES_DATA}
//                 />
//               </ProtectedRoute>
//             } />
            
//             {/* ... keep all other routes the same ... */}
            
//             <Route path="/test/:category" element={
//               <ProtectedRoute>
//                 <UserTest 
//                   user={user} 
//                   questions={appData.questions} 
//                   saveAppData={saveAppData} 
//                   appData={appData}
//                   allCategoriesData={ALL_CATEGORIES_DATA}
//                 />
//               </ProtectedRoute>
//             } />
            
//             {/* ... keep all admin routes ... */}
//           </Routes>
//         </div>
//       </Router>
//     </LanguageProvider>
//   );
// }

// export default App;






import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LanguageSelection from './components/LanguageSelection';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import UserTest from './components/UserTest';
import AddQuestion from './components/AddQuestion';
import ViewPerformance from './components/ViewPerformance';
import UserManagement from './components/UserManagement';
import { ALL_CATEGORIES_DATA } from './data/allCategories';
import './App.css';
import './mobile.css';
// Helper functions to replace the ones from questions.js
const getQuestionsByCategory = (categoryId) => {
  const category = ALL_CATEGORIES_DATA[categoryId];
  return category ? category.questions : [];
};

const getAllCategories = () => {
  return Object.keys(ALL_CATEGORIES_DATA);
};

// Convert ALL_CATEGORIES_DATA to the old format for backward compatibility
const convertToQuestionsFormat = () => {
  const questions = {};
  Object.keys(ALL_CATEGORIES_DATA).forEach(categoryId => {
    questions[categoryId] = ALL_CATEGORIES_DATA[categoryId].questions;
  });
  return questions;
};

const initialQuestions = convertToQuestionsFormat();

// Helper functions for question management
const addQuestion = (questions, newQuestion) => {
  const category = newQuestion.category;
  if (!questions[category]) {
    questions[category] = [];
  }
  questions[category].push({
    ...newQuestion,
    id: Date.now()
  });
  return questions;
};

const deleteQuestion = (questions, category, questionId) => {
  if (questions[category]) {
    questions[category] = questions[category].filter(q => q.id !== questionId);
  }
  return questions;
};

const updateQuestion = (questions, category, questionId, updatedData) => {
  if (questions[category]) {
    const index = questions[category].findIndex(q => q.id === questionId);
    if (index !== -1) {
      questions[category][index] = { ...questions[category][index], ...updatedData };
    }
  }
  return questions;
};

const sampleQuestion = {
  id: null,
  text: '',
  urduText: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  category: '',
  language: 'english'
};

const validateQuestion = (question) => {
  const errors = [];
  
  if (!question.text.trim()) {
    errors.push('Question text is required');
  }
  
  if (!question.urduText.trim()) {
    errors.push('Urdu question text is required');
  }
  
  if (question.options.some(opt => !opt.trim())) {
    errors.push('All options are required');
  }
  
  if (question.correctAnswer < 0 || question.correctAnswer > 3) {
    errors.push('Correct answer must be between 0 and 3');
  }
  
  if (!question.category) {
    errors.push('Category is required');
  }
  
  return errors;
};

// SIMPLIFIED Route Guards - Fixed version
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const location = useLocation();
  
  // Get user from localStorage only
  const savedUser = localStorage.getItem('user');
  const user = savedUser ? JSON.parse(savedUser) : null;
  
  if (!user) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  if (requireAdmin && user.role !== 'admin') {
    // If not admin but trying to access admin route, redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// In your App.js, update the PublicRoute component:
const PublicRoute = ({ children }) => {
  const location = useLocation();
  
  // Get user from localStorage
  const savedUser = localStorage.getItem('user');
  const user = savedUser ? JSON.parse(savedUser) : null;
  
  // Only redirect if we're NOT on the logout path and user exists
  if (user) {
    // If trying to access language selection or login while logged in, redirect to appropriate dashboard
    if (location.pathname === '/' || location.pathname === '/login' || location.pathname === '/signup') {
      return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
    }
  }
  
  return children;
};
function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [appData, setAppData] = useState({
    users: [],
    questions: initialQuestions,
    testResults: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppData();
  }, []);

  // Sync user state with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const loadAppData = async () => {
    try {
      const savedData = localStorage.getItem('navttc_app_data');
      
      if (savedData) {
        const data = JSON.parse(savedData);
        const validatedData = {
          users: Array.isArray(data.users) ? data.users : [],
          questions: data.questions || initialQuestions,
          testResults: Array.isArray(data.testResults) ? data.testResults : []
        };
        setAppData(validatedData);
      } else {
        setAppData({
          users: [],
          questions: initialQuestions,
          testResults: []
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setAppData({
        users: [],
        questions: initialQuestions,
        testResults: []
      });
    } finally {
      setLoading(false);
    }
  };

  const saveAppData = async (newData) => {
    try {
      localStorage.setItem('navttc_app_data', JSON.stringify(newData));
      setAppData(newData);
      
      if (user && newData.users) {
        const updatedUser = newData.users.find(u => u.id === user.id);
        if (updatedUser) {
          setUser(updatedUser);
        }
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const handleLogin = (userData) => {
    const userWithTimestamp = {
      ...userData,
      lastActive: new Date().toISOString()
    };
    
    setUser(userWithTimestamp);
    
    const userExists = appData.users.some(u => u.id === userData.id);
    
    if (!userExists) {
      const newUser = {
        id: userData.id,
        name: userData.name,
        email: userData.email || '',
        password: userData.password || '',
        role: userData.role || 'user',
        selectedCategory: null,
        testsTaken: [],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        lastTestDate: null
      };
      const updatedUsers = [...appData.users, newUser];
      const newData = { ...appData, users: updatedUsers };
      saveAppData(newData);
    } else {
      const updatedUsers = appData.users.map(u => {
        if (u.id === userData.id) {
          return { 
            ...u, 
            lastActive: new Date().toISOString() 
          };
        }
        return u;
      });
      
      const newData = { ...appData, users: updatedUsers };
      saveAppData(newData);
    }
  };

const handleLogout = () => {
  // Clear ALL authentication data
  localStorage.removeItem('user');
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser'); // If you have this
  setUser(null);
  
  // REMOVE this line - you can't use navigate here
  // navigate('/', { replace: true });
  
  // The navigation will happen automatically because:
  // 1. setUser(null) triggers the ProtectedRoute to redirect
  // 2. User will be redirected to '/' by your route guards
};

  const addUser = (newUser) => {
    const completeUser = {
      ...newUser,
      id: newUser.id || Date.now(),
      createdAt: newUser.createdAt || new Date().toISOString(),
      lastActive: newUser.lastActive || new Date().toISOString(),
      selectedCategory: newUser.selectedCategory || null,
      testsTaken: newUser.testsTaken || [],
      lastTestDate: newUser.lastTestDate || null
    };
    const updatedUsers = [...appData.users, completeUser];
    const newData = { ...appData, users: updatedUsers };
    saveAppData(newData);
    
    // Auto-login after signup
    setUser(completeUser);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <LanguageProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public routes - redirect if already logged in */}
            <Route path="/" element={
              <PublicRoute>
                <LanguageSelection />
              </PublicRoute>
            } />
            
            <Route path="/login" element={
              <PublicRoute>
                <Login onLogin={handleLogin} users={appData.users || []} />
              </PublicRoute>
            } />
            
            <Route path="/signup" element={
              <PublicRoute>
                <Signup onSignup={addUser} />
              </PublicRoute>
            } />
            
            {/* Regular user dashboard - requires authentication */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard 
                  user={user} 
                  onLogout={handleLogout} 
                  questions={appData.questions} 
                  allCategoriesData={ALL_CATEGORIES_DATA}
                />
              </ProtectedRoute>
            } />
            
            {/* Test route - requires authentication */}
            <Route path="/test/:category" element={
              <ProtectedRoute>
                <UserTest 
                  user={user} 
                  questions={appData.questions} 
                  saveAppData={saveAppData} 
                  appData={appData}
                  allCategoriesData={ALL_CATEGORIES_DATA}
                />
              </ProtectedRoute>
            } />
            
            {/* Admin dashboard - requires admin role */}
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin={true}>
                <AdminDashboard 
                  user={user} 
                  onLogout={handleLogout} 
                  allCategoriesData={ALL_CATEGORIES_DATA}
                />
              </ProtectedRoute>
            } />
            
            {/* Admin question management - requires admin role */}
            <Route path="/add-question/:category" element={
              <ProtectedRoute requireAdmin={true}>
                <AddQuestion 
                  questions={appData.questions} 
                  saveAppData={saveAppData} 
                  appData={appData}
                  allCategoriesData={ALL_CATEGORIES_DATA}
                  addQuestion={addQuestion}
                  updateQuestion={updateQuestion}
                  validateQuestion={validateQuestion}
                  sampleQuestion={sampleQuestion}
                  user={user}
                />
              </ProtectedRoute>
            } />
            
            {/* Admin performance view - requires admin role */}
            <Route path="/performance" element={
              <ProtectedRoute requireAdmin={true}>
                <ViewPerformance 
                  testResults={appData.testResults || []} 
                  users={appData.users || []}
                  allCategoriesData={ALL_CATEGORIES_DATA}
                  user={user}  
                  onLogout={handleLogout}  
                />
              </ProtectedRoute>
            } />
            
            {/* Admin user management - requires admin role */}
            <Route path="/users" element={
              <ProtectedRoute requireAdmin={true}>
                <UserManagement 
                  users={appData.users || []} 
                  testResults={appData.testResults || []}
                  saveAppData={saveAppData} 
                  user={user} 
                  onLogout={handleLogout}
                />
              </ProtectedRoute>
            } />
            
            {/* Fallback route */}
            <Route path="*" element={
              user ? (
                user.role === 'admin' ? (
                  <Navigate to="/admin" replace />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              ) : (
                <Navigate to="/" replace />
              )
            } />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export { 
  getQuestionsByCategory, 
  getAllCategories, 
  addQuestion, 
  deleteQuestion, 
  updateQuestion,
  validateQuestion,
  sampleQuestion
};

export default App;