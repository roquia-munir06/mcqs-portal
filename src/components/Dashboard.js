import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ALL_CATEGORIES_DATA } from '../data/allCategories';
import ManualGuide from '../components/ManualGuide'; // Add this import
import '../components.css';

function Dashboard({ user, onLogout, allCategoriesData = ALL_CATEGORIES_DATA }) {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const isRTL = language === 'urdu';
  
  // State to track which category's manual guide to show
  const [showManualGuide, setShowManualGuide] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Get all categories from ALL_CATEGORIES_DATA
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

  const JOB_CATEGORIES = getAllCategories();

  const handleStartTest = (categoryId) => {
    if (!user) {
      console.error('User is null');
      navigate('/login');
      return;
    }
    
    // Check if category exists and has questions
    const category = allCategoriesData[categoryId];
    if (!category || !category.questions || category.questions.length === 0) {
      alert(language === 'english' 
        ? 'No questions available for this category yet' 
        : 'اس زمرے کے لیے فی الحال کوئی سوالات دستیاب نہیں ہیں');
      return;
    }
    
    console.log(`User ${user.name} starting test for category: ${categoryId}`);
    
    // Check if this is packing worker category
    if (categoryId === 'packingWorker') {
      // Show manual guide first
      setSelectedCategory(categoryId);
      setShowManualGuide(true);
    } else {
      // Navigate directly to test for other categories
      navigate(`/test/${categoryId}`);
    }
  };

  const handleManualGuideClose = () => {
    // After user understands the manual, navigate to test
    setShowManualGuide(false);
    if (selectedCategory) {
      navigate(`/test/${selectedCategory}`);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/', { replace: true });
  };

  if (!user) {
    return <div className="dashboard-container">Loading...</div>;
  }

  return (
    <div className="dashboard-container" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
     
      <div className="dashboard-header">
        <div className="user-name">
          <span>{user.name}</span>
        </div>
        
        <div className="logout-container">
          <button className="btn-logout" onClick={handleLogout}>
            {t('logout')}
          </button>
        </div>
      </div>

      <div className="welcome-section">
        <h1>{t('welcome')}, {user.name}!</h1>
        <p>{t('selectTest')}</p>
        <p className="categories-count">
          {language === 'urdu' ? 'کل زمروں کی تعداد' : t('totalCategories')}: <strong>{JOB_CATEGORIES.length}</strong>
        </p>
      </div>

      {/* Scrollable main content area */}
      <div className="dashboard-main-content">
        <div className="categories-grid">
          {JOB_CATEGORIES.map(category => {
            const hasQuestions = category.questionCount > 0;
            
            return (
              <div key={category.id} className="category-card">
                <div className="category-content">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3>{language === 'urdu' ? category.urduName : category.name}</h3>
                  <div className="questions-count">
                    {language === 'urdu' ? 'سوالات' : t('questions')}: <strong>{category.questionCount}</strong>
                  </div>
                  <div className="button-container">
                    <button 
                      className={`btn-start ${!hasQuestions ? 'disabled' : ''}`}
                      onClick={() => handleStartTest(category.id)}
                      disabled={!hasQuestions}
                      title={!hasQuestions ? 
                        (language === 'english' ? 'No questions available' : 'سوالات دستیاب نہیں ہیں') : ''}
                    >
                      {t('startTest')}
                    </button>
                  </div>
                  {!hasQuestions && (
                    <div className="no-questions-warning">
                      <small>
                        {language === 'english' ? 'Coming soon' : 'جلد آ رہا ہے'}
                      </small>
                    </div>
                  )}
                  
                  {/* Special indicator for packing worker */}
                  {category.id === 'packingWorker' && hasQuestions && (
                    <div className="manual-indicator">
                      <small>
                        {language === 'english' ? '📚 Manual guide included' : '📚 رہنمائی دستی شامل ہے'}
                      </small>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Manual Guide Modal for Packing Worker */}
   {showManualGuide && (
  <ManualGuide 
    onClose={() => {
      // Just close the modal, stay on dashboard
      setShowManualGuide(false);
      setSelectedCategory(null);
    }}
    onStartTest={() => {
      // Close modal AND navigate to test
      setShowManualGuide(false);
      if (selectedCategory) {
        navigate(`/test/${selectedCategory}`);
      }
    }}
    language={language}
  />
)}
    </div>
  );
}

export default Dashboard;










// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useLanguage } from '../context/LanguageContext';
// import { ALL_CATEGORIES_DATA } from '../data/allCategories';
// import '../components.css';

// function Dashboard({ user, onLogout, allCategoriesData = ALL_CATEGORIES_DATA }) {
//   const navigate = useNavigate();
//   const { t, language } = useLanguage();
//   const isRTL = language === 'urdu';

//   // Get all categories from ALL_CATEGORIES_DATA
//   const getAllCategories = () => {
//     return Object.keys(allCategoriesData).map(categoryId => ({
//       id: categoryId,
//       name: allCategoriesData[categoryId].name,
//       urduName: allCategoriesData[categoryId].urduName,
//       questionCount: allCategoriesData[categoryId].questionCount || 
//                    (allCategoriesData[categoryId].questions ? allCategoriesData[categoryId].questions.length : 0),
//       icon: allCategoriesData[categoryId].icon || '📋'
//     }));
//   };

//   const JOB_CATEGORIES = getAllCategories();

//   const handleStartTest = (categoryId) => {
//     if (!user) {
//       console.error('User is null');
//       navigate('/login');
//       return;
//     }
    
//     // Check if category exists and has questions
//     const category = allCategoriesData[categoryId];
//     if (!category || !category.questions || category.questions.length === 0) {
//       alert(language === 'english' 
//         ? 'No questions available for this category yet' 
//         : 'اس زمرے کے لیے فی الحال کوئی سوالات دستیاب نہیں ہیں');
//       return;
//     }
    
//     console.log(`User ${user.name} starting test for category: ${categoryId}`);
//     navigate(`/test/${categoryId}`);
//   };

//   const handleLogout = () => {
//     onLogout();
//     navigate('/', { replace: true });
//   };

//   if (!user) {
//     return <div className="dashboard-container">Loading...</div>;
//   }

//   return (
//     <div className="dashboard-container" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
     
//       <div className="dashboard-header">
//         <div className="user-name">
//           <span>{user.name}</span>
//         </div>
        
//         <div className="logout-container">
//           <button className="btn-logout" onClick={handleLogout}>
//             {t('logout')}
//           </button>
//         </div>
//       </div>

//       <div className="welcome-section">
//         <h1>{t('welcome')}, {user.name}!</h1>
//         <p>{t('selectTest')}</p>
//         <p className="categories-count">
//           {language === 'urdu' ? 'کل زمروں کی تعداد' : t('totalCategories')}: <strong>{JOB_CATEGORIES.length}</strong>
//         </p>
//       </div>

//       {/* Scrollable main content area */}
//       <div className="dashboard-main-content">
//         <div className="categories-grid">
//           {JOB_CATEGORIES.map(category => {
//             const hasQuestions = category.questionCount > 0;
            
//             return (
//               <div key={category.id} className="category-card">
//                 <div className="category-content">
//                   <div className="category-icon">
//                     {category.icon}
//                   </div>
//                   <h3>{language === 'urdu' ? category.urduName : category.name}</h3>
//                   <div className="questions-count">
//                     {language === 'urdu' ? 'سوالات' : t('questions')}: <strong>{category.questionCount}</strong>
//                   </div>
//                   <div className="button-container">
//                     <button 
//                       className={`btn-start ${!hasQuestions ? 'disabled' : ''}`}
//                       onClick={() => handleStartTest(category.id)}
//                       disabled={!hasQuestions}
//                       title={!hasQuestions ? 
//                         (language === 'english' ? 'No questions available' : 'سوالات دستیاب نہیں ہیں') : ''}
//                     >
//                       {t('startTest')}
//                     </button>
//                   </div>
//                   {!hasQuestions && (
//                     <div className="no-questions-warning">
//                       <small>
//                         {language === 'english' ? 'Coming soon' : 'جلد آ رہا ہے'}
//                       </small>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;