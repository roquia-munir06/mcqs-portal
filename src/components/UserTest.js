import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ALL_CATEGORIES_DATA } from '../data/allCategories'; // Your updated bilingual file
import '../components.css';
import dataStorage from '../utils/dataStorage';
import { useLanguage } from '../context/LanguageContext';

function UserTest({ user, saveAppData, appData }) {
  const { category } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  
  // ADD THIS: Mobile detection
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  
 
  
   const handleManualSubmit = () => {
    if (testSubmitted) return;
    handleSubmitTest();
  };

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  // Fetch questions from ALL_CATEGORIES_DATA
   const getCategoryQuestions = () => {
    if (ALL_CATEGORIES_DATA[category]) {
      return ALL_CATEGORIES_DATA[category].questions || [];
    }
    return [];
  };
  const categoryQuestions = getCategoryQuestions();
  const totalQuestions = categoryQuestions.length;

  // Get category name in appropriate language
  // Get category name in appropriate language
// Get category name in appropriate language

useEffect(() => {
    if (!ALL_CATEGORIES_DATA[category]) {
      // Invalid category - redirect immediately
      navigate('/dashboard', { replace: true });
      return;
    }
    
    if (totalQuestions === 0) {
      // No questions - show message and redirect after delay
      const timer = setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [category, totalQuestions, navigate]);

const getCategoryName = () => {
  if (ALL_CATEGORIES_DATA[category]) {
    if (language === 'english') {
      // For English, use the English name if available
      return ALL_CATEGORIES_DATA[category].name || category;
    } else {
      // For Urdu, use Urdu name
      return ALL_CATEGORIES_DATA[category].urduName || 
             ALL_CATEGORIES_DATA[category].name || 
             category;
    }
  }
  return category;
};

  // Calculate progress percentage
  const calculateProgress = () => {
    const answeredQuestions = Object.keys(selectedAnswers).length;
    return totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;
  };

  useEffect(() => {
    if (timeLeft > 0 && !testSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !testSubmitted) {
      handleSubmitTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, testSubmitted]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const handleSubmitTest = () => {
    if (testSubmitted) return;
    
    let score = 0;
    categoryQuestions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        score++;
      }
    });

    const testResult = {
      userId: user.id,
      userName: user.name,
      category: category,
      categoryName: getCategoryName(),
      score: score,
      total: totalQuestions,
      percentage: totalQuestions > 0 ? (score / totalQuestions) * 100 : 0,
      status: score >= totalQuestions * 0.6 ? 'Passed' : 'Failed',
      timeTaken: 30 * 60 - timeLeft
    };
    
    const success = dataStorage.addTestResult(testResult);
    
    if (success) {
      setTestSubmitted(true);
      setShowThankYou(true);
    } else {
      alert(language === 'english' ? 'Error saving test results. Please try again.' : 'ٹیسٹ نتائج محفوظ کرنے میں خرابی۔ براہ کرم دوبارہ کوشش کریں۔');
    }
  };
  const currentQ = categoryQuestions[currentQuestion];
  const progressPercentage = calculateProgress();

if (showThankYou) {
  return (
    <div style={{
      ...styles.thankYouContainer,
      padding: isMobile ? '20px 15px' : '40px 20px',
    }}>
      <div style={{
        ...styles.thankYouCard,
        padding: isMobile ? '25px 20px' : '40px',
        maxWidth: isMobile ? '90%' : '500px',
        margin: isMobile ? '20px auto' : '0 auto',
      }}>
        <h1 style={{
          ...styles.thankYouTitle,
          fontSize: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '15px' : '20px',
        }}>
          {language === 'english' ? 'Thank You!' : 'شکریہ!'}
        </h1>
        <p style={{
          ...styles.thankYouMessage,
          fontSize: isMobile ? '16px' : '18px',
          marginBottom: isMobile ? '20px' : '25px',
          lineHeight: isMobile ? '1.5' : '1.6',
        }}>
          {language === 'english' 
            ? `Your test for ${getCategoryName()} has been completed. Your results are pending.`
            : `آپ کا ٹیسٹ ${getCategoryName()} کے لیے مکمل ہو چکا ہے۔ آپ کے نتائج کا انتظار ہے۔`
          }
        </p>
        <div style={{
          ...styles.additionalInfo,
          padding: isMobile ? '15px' : '20px',
          marginBottom: isMobile ? '20px' : '30px',
        }}>
          <p style={{
            ...styles.infoText,
            fontSize: isMobile ? '14px' : '16px',
            margin: isMobile ? '6px 0' : '8px 0',
          }}>
            {language === 'english'
              ? 'You will be notified of your results soon.'
              : 'آپ کو جلد ہی اپنے نتائج سے آگاہ کر دیا جائے گا۔'
            }
          </p>
          <p style={{
            ...styles.infoText,
            fontSize: isMobile ? '14px' : '16px',
            margin: isMobile ? '6px 0' : '8px 0',
          }}>
            {language === 'english'
              ? 'Please return to your dashboard.'
              : 'براہ کرم اپنے ڈیش بورڈ پر واپس جائیں۔'
            }
          </p>
        </div>
        <button 
          onClick={() => navigate('/dashboard', { replace: true })}
          style={{
            ...styles.backButton,
            padding: isMobile ? '10px 25px' : '12px 30px',
            fontSize: isMobile ? '14px' : '16px',
            height: isMobile ? '40px' : 'auto',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          {language === 'english' ? 'Back to Dashboard' : 'ڈیش بورڈ پر واپس جائیں'}
        </button>
      </div>
    </div>
  );
}

 if (totalQuestions === 0) {
    return (
      <div style={{
        ...styles.noQuestions,
        direction: language === 'english' ? 'ltr' : 'rtl',
        textAlign: language === 'english' ? 'left' : 'right'
      }}>
        <h2>
          {language === 'english'
            ? 'No questions available for this category'
            : 'اس زمرے کے لیے کوئی سوالات دستیاب نہیں ہیں'
          }
        </h2>
        <p>
          {language === 'english'
            ? 'Redirecting to dashboard...'
            : 'ڈیش بورڈ پر ری ڈائریکٹ کیا جا رہا ہے...'
          }
        </p>
        <button onClick={() => navigate('/dashboard', { replace: true })}>
          {language === 'english' ? 'Go to Dashboard Now' : 'ابھی ڈیش بورڈ پر جائیں'}
        </button>
      </div>
    );
  }

  // Determine layout direction based on language
  const contentDirection = language === 'english' ? 'row' : 'row-reverse';
  const questionSidebarOrder = language === 'english' ? 1 : 0;
  const contentWrapperOrder = language === 'english' ? 0 : 1;

  return (
   <div style={{
  ...styles.container,
  ...(isMobile && mobileStyles.container), // ADD THIS
  direction: language === 'english' ? 'ltr' : 'rtl',
  paddingBottom: window.innerWidth <= 768 ? '60px' : '80px'
}}>
      {/* Top Navigation Bar */}
      <div style={{
  ...styles.topNav,
  ...(isMobile && mobileStyles.topNav), // ADD THIS
  flexDirection: language === 'english' ? 'row' : 'row-reverse'
}}>
        {/* Complete Section Button with Progress Bar */}
        {/* Complete Section Button with Progress Bar */}
<div style={{
  ...styles.topNavLeft,
  ...(isMobile && mobileStyles.topNavLeft),
  justifyContent: language === 'english' ? 'flex-start' : 'flex-end',
  order: language === 'english' ? 1 : 3,
  width: '100%', // ADD THIS
}}>
 <div style={{
  ...styles.progressSection,
  ...(isMobile && mobileStyles.progressSection),
  flexDirection: isMobile ? 'column' : 'row', // ALWAYS 'row' for web (not 'row-reverse')
  width: '100%',
}}>
  <div style={{
    width: isMobile ? '100%' : 'auto',
    display: 'flex',
    justifyContent: 'center'
  }}>
    <button 
      className="section-complete-btn"
      style={{
        ...styles.sectionCompleteButton,
        backgroundColor: '#075c4bff',
        ...(isMobile && mobileStyles.sectionCompleteButton), // ADD THIS
      }}
      onClick={handleManualSubmit}
    >
      <span style={styles.sectionCompleteText}>
        {language === 'english' ? 'Complete Section' : 'سیکشن مکمل کریں'}
      </span>
    </button>
  </div>
    <div style={{
      ...styles.progressBarContainer,
      ...(isMobile && mobileStyles.progressBarContainer),
      flexDirection: language === 'english' ? 'row' : 'row-reverse',
      width: isMobile ? '100%' : 'auto', // RESPONSIVE width
    }}>
      <div style={{
        ...styles.progressBarBackground,
        flex: isMobile ? 1 : undefined, // ADD for mobile
        width: isMobile ? '100%' : '150px', // RESPONSIVE width
      }}>
        <div 
          style={{
            ...styles.progressBarFill,
            width: `${progressPercentage}%`,
            backgroundColor: '#075c4bff'
          }}
        />
      </div>
     <span style={{
  ...styles.progressText,  // Spread the existing styles
  fontSize: isMobile ? '11px' : '14px', // Then override/add properties
}}>
  {Math.round(progressPercentage)}%
</span>

    </div>
  </div>
</div>

{/* Time Display */}
<div style={{
  ...styles.topNavCenter,
  order: 2,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
}}>
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    margin: 0,
    padding: 0,
  }}>
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 0,
      padding: 0,
      width: '100%',
      gap: isMobile ? '1px' : '3px', // ADD THIS - very small gap
    }}>
      <span style={{
         fontSize: isMobile ? '12px' : '18px',
        color: '#bdc3c7',
        margin: 0,
        padding: 0,
        textAlign: 'center',
        display: 'block',
      }}>
        {language === 'english' ? 'Remaining Time' : 'سیکشن کا باقی وقت'}
      </span>
      <span style={{
        fontSize: isMobile ? '12px' : '20px',
        margin: 0, // No margin here
        padding: 0,
        display: 'inline-block',
        lineHeight: 1,
      }}>
        🕐
      </span>
    </div>
    <div style={{
      fontSize: isMobile ? '13px' : '16px',
      fontWeight: '650',
      color: 'white',
      fontFamily: 'monospace',
      margin: 0,
      padding: 0,
      textAlign: 'center',
      width: '100%',
      lineHeight: 1,
      marginTop: isMobile ? '2px' : '0',
    }}>
      {formatTime(timeLeft)}
    </div>
  </div>
</div>
        
        {/* Question and Section Numbers */}
{/* Question and Section Numbers */}
<div style={{
  ...styles.topNavRight,
  ...(isMobile && mobileStyles.topNavRight), // ADD THIS
  order: language === 'english' ? 3 : 1,
}}>
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: language === 'english' ? 'flex-end' : 'flex-start',
    gap: '3px',
  }}>
    
    <div style={styles.questionInfo}>
      <span style={styles.questionLabel}>
        {language === 'english' ? 'Question:' : 'سوال:'}
      </span>
      <span style={styles.numberDisplay}>{currentQuestion + 1}</span>
    </div>
    <div style={styles.sectionInfo}>
      <span style={styles.sectionLabel}>
        {language === 'english' ? 'Section:' : 'سیکشن:'}
      </span>
      <span style={styles.numberDisplay}>1</span>
    </div>
  </div>
</div>
</div>
      
<div style={{
  ...styles.secondaryNav,
  flexDirection: language === 'english' ? 'row' : 'row-reverse'
}}>
  {/* For Urdu, swap the order of these two divs */}
  {language === 'english' ? (
    <>
      {/* English order: Candidate on left, Test on right */}
      <div style={{
        ...styles.secondaryNavLeft,
        justifyContent: language === 'english' ? 'flex-start' : 'flex-end'
      }}>
        <span style={styles.candidateText}>
          {language === 'english' ? 'Candidate:' : 'امیدوار:'}
        </span>
        <span style={styles.userName}>{user.name}</span>
      </div>
      
      <div style={{
        ...styles.secondaryNavRight,
        justifyContent: language === 'english' ? 'flex-end' : 'flex-start'
      }}>
        <span style={styles.testText}>
          {language === 'english' ? 'Test:' : 'ٹیسٹ:'}
        </span>
        <span style={styles.testInfo}>
          {language === 'english' ? `English- ${getCategoryName()}` : getCategoryName()}
        </span>
      </div>
    </>
  ) : (
    <>
      {/* Urdu order: Test on left, Candidate on right */}
      <div style={{
        ...styles.secondaryNavLeft,
        justifyContent: language === 'english' ? 'flex-start' : 'flex-end'
      }}>
        <span style={styles.testText}>
          {language === 'english' ? 'Test:' : 'ٹیسٹ:'}
        </span>
        <span style={styles.testInfo}>
          {language === 'english' ? `English- ${getCategoryName()}` : `اردو- ${getCategoryName()}`}
        </span>
      </div>
      
      <div style={{
        ...styles.secondaryNavRight,
        justifyContent: language === 'english' ? 'flex-end' : 'flex-start'
      }}>
        <span style={styles.candidateText}>
          {language === 'english' ? 'Candidate:' : 'امیدوار:'}
        </span>
        <span style={styles.userName}>{user.name}</span>
      </div>
    </>
  )}
</div>
      
      {/* Main Content Area */}
      <div style={{
        ...styles.mainContainer,
        flexDirection: contentDirection
      }}>
        {/* Question Numbers Sidebar */}
        <div style={{
          ...styles.questionSidebar,
          order: questionSidebarOrder
        }}>
          <div style={styles.questionNumbersContainer}>
            {Array.from({ length: totalQuestions }, (_, i) => (
              <div 
                key={i} 
                style={{
                  ...styles.questionNumberCircle,
                  ...(i === currentQuestion ? styles.activeQuestionCircle : {}),
                  ...(selectedAnswers[i] !== undefined ? styles.answeredQuestionCircle : {})
                }}
                onClick={() => setCurrentQuestion(i)}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Box */}
        <div style={{
          ...styles.contentWrapper,
          order: contentWrapperOrder
        }}>
          {/* Question Area */}
      {/* Question Area */}
<div style={styles.questionArea}>
  <div style={styles.questionContent}>
    <p style={{
      ...styles.questionText,
      textAlign: language === 'english' ? 'left' : 'right',
      direction: language === 'english' ? 'ltr' : 'rtl'
    }}>
      {language === 'english' 
        ? (currentQ.englishText || currentQ.text)
        : currentQ.text}
    </p>
  </div>
</div>
          
         {/* Options Area */}
<div style={styles.optionsArea}>
  {(language === 'english' ? (currentQ.englishOptions || currentQ.options) : currentQ.options)
    .map((option, index) => (
    <div 
      key={index} 
      style={{
        ...styles.optionRow,
        ...(selectedAnswers[currentQuestion] === index ? styles.selectedOptionRow : {}),
        flexDirection: language === 'english' ? 'row' : 'row-reverse',
        marginLeft: language === 'english' ? '0' : '50px',
        marginRight: language === 'english' ? '50px' : '0'
      }}
      onClick={() => handleAnswerSelect(currentQuestion, index)}
    >
      {/* Option letter - positioned based on language */}
      <div style={{
        ...styles.optionLeft,
        position: 'absolute',
        left: language === 'english' ? 'auto' : '-45px',
        right: language === 'english' ? '-45px' : 'auto'
      }}>
        <span style={styles.optionLetter}>
          {['A', 'B', 'C', 'D'][index]}
        </span>
      </div>
      
      {/* Option text */}
      <div style={styles.optionRight}>
        <span style={{
          ...styles.optionText,
          textAlign: language === 'english' ? 'left' : 'right',
          direction: language === 'english' ? 'ltr' : 'rtl'
        }}>
          {option}
        </span>
      </div>
    </div>
  ))}
</div>
        </div>
      </div>

      {/* Bottom Fixed Navbar */}
      <div style={styles.bottomFixedNav}>
        <div style={{
          ...styles.bottomFixedNavContent,
          justifyContent: language === 'english' ? 'flex-start' : 'flex-end',
          flexDirection: language === 'english' ? 'row' : 'row-reverse'
        }}>
        {language === 'english' ? (
  // For English: Previous first, then Next
  <>
    <button 
      style={styles.backButtonFixed}
      onClick={handlePreviousQuestion}
    >
      <span style={styles.backButtonText}>
        ‹ Previous
      </span>
    </button>
    
    <button 
      style={styles.nextButtonFixed}
      onClick={handleNextQuestion}
    >
      <span style={styles.nextButtonText}>
        Next ›
      </span>
    </button>
  </>
) : (
  // For Urdu: Next first, then Previous
  <>
    <button 
      style={styles.backButtonFixed}
      onClick={handlePreviousQuestion}
    >
      <span style={styles.backButtonText}>
        › واپس پیچھے
      </span>
    </button>
    
    <button 
      style={styles.nextButtonFixed}
      onClick={handleNextQuestion}
    >
      <span style={styles.nextButtonText}>
        اگلا ‹
      </span>
    </button>
  </>
)}
        </div>
      </div>
    </div>
  );
}

const styles = {
 mainContainer: {
    display: 'flex',
    gap: window.innerWidth <= 768 ? '5px' : '8px', // Reduced gap on mobile
    marginBottom: '0',
    flex: 1,
    minHeight: '0',
    padding: window.innerWidth <= 768 ? '5px' : '10px', // Reduced padding on mobile
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  
  topNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'black',
    color: 'white',
    padding: '10px 30px',
    marginBottom: '0',
    minHeight: '65px',
    maxHeight: '65px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  
  topNavLeft: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  
  topNavCenter: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 1,
  minWidth: 0,
  width: '100%', // Add this for mobile
},
topNavRight: {
  display: 'flex',
  alignItems: 'center',
  flex: 1,
  minWidth: 0,
  justifyContent: 'flex-end', // Default for English
},
  
  progressSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    width: '100%',
  },
// In your main styles object, update sectionCompleteButton:
sectionCompleteButton: {
  backgroundColor: '#075c4bff',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  padding: '12px 16px', // Reduced horizontal padding
  fontSize: '14px', // Slightly smaller
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.3s',
  height: '45px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'normal', // CHANGED from 'nowrap' to 'normal'
  minWidth: '160px', // Reduced from 180px
  maxWidth: '200px', // Added maxWidth
  boxSizing: 'border-box',
  textDecoration: 'none',
  outline: 'none',
  textAlign: 'center', // Added
},

  sectionCompleteText: {
    display: 'block',
  },
  
  thankYouContainer: {
    textAlign: 'center',
    padding: '40px 20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    maxHeight: '100vh',
    overflow: 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  thankYouCard: {
    backgroundColor: 'white',
    maxWidth: '500px',
    margin: '0 auto',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  
  thankYouIcon: {
    fontSize: '60px',
    marginBottom: '20px',
    color: '#075c4bff',
  },
  
  thankYouTitle: {
    color: '#2c3e50',
    fontSize: '32px',
    marginBottom: '20px',
    fontWeight: 'bold',
  },
  
  thankYouMessage: {
    color: '#555',
    fontSize: '18px',
    lineHeight: '1.6',
    marginBottom: '25px',
  },
  
  additionalInfo: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px',
  },
  
  infoText: {
    color: '#666',
    fontSize: '16px',
    lineHeight: '1.5',
    margin: '8px 0',
  },
  
  backButton: {
    padding: '12px 30px',
    backgroundColor: '#2f8878ff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '15px',
    transition: 'all 0.3s ease',
    display: 'block',
    margin: '0 auto',
  },
  
  progressBarContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '150px',
  },
  
  progressBarBackground: {
  flex: 1,
  height: window.innerWidth <= 768 ? '4px' : '8px', // 4px on mobile, 8px on desktop
  backgroundColor: '#bdbfc4ff',
  borderRadius: window.innerWidth <= 768 ? '2px' : '3px', // Optional: smaller radius on mobile
  overflow: 'hidden',
},
  
  progressBarFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 0.3s ease',
  },
  
  progressText: {
    fontSize: '14px',
    color: '#bdc3c7',
    minWidth: '35px',
    textAlign: 'center',
  },
  
 secondaryNav: {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#208873ff',
  color: 'white',
  padding: window.innerWidth <= 768 ? '8px 15px' : '8px 30px', // Adjusted mobile padding
  minHeight: window.innerWidth <= 768 ? '35px' : '30px', // Increased for mobile
  maxHeight: window.innerWidth <= 768 ? '35px' : '30px',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  // ADD: Flex wrap for mobile
  flexWrap: window.innerWidth <= 768 ? 'wrap' : 'nowrap',
  gap: window.innerWidth <= 768 ? '5px' : '0',
},
  
secondaryNavLeft: {
  display: 'flex',
  alignItems: 'center',
  gap: window.innerWidth <= 768 ? '8px' : '10px', // Reduced gap for mobile
  flex: 1,
  // ADD: For mobile, ensure proper width
  minWidth: window.innerWidth <= 768 ? '45%' : 'auto',
  justifyContent: window.innerWidth <= 768 ? 'flex-start' : 'flex-start',
  // ADD: For Urdu RTL
  textAlign: 'left',
},

secondaryNavRight: {
  display: 'flex',
  alignItems: 'center',
  gap: window.innerWidth <= 768 ? '8px' : '10px', // Reduced gap for mobile
  flex: 1,
  // ADD: For mobile, ensure proper width
  minWidth: window.innerWidth <= 768 ? '45%' : 'auto',
  justifyContent: window.innerWidth <= 768 ? 'flex-start' : 'flex-end',
  // ADD: For Urdu RTL
  textAlign: 'left',
},
  
  candidateText: {
  fontSize: window.innerWidth <= 768 ? '11px' : '15px', // Smaller on mobile
  fontWeight: 'bold',
  color: '#e0e0e0',
  whiteSpace: 'nowrap', // Prevent text wrapping
},
  
userName: {
  fontSize: window.innerWidth <= 768 ? '11px' : '15px', // Smaller on mobile
  fontWeight: 'bold',
  color: '#e0e0e0',
  whiteSpace: 'nowrap', // Prevent text wrapping
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: window.innerWidth <= 768 ? '100px' : '200px', // Limit width on mobile
},
  
testText: {
  color: '#e0e0e0',
  fontSize: window.innerWidth <= 768 ? '11px' : '15px', // Smaller on mobile
  fontWeight: 'bold',
  whiteSpace: 'nowrap', // Prevent text wrapping
},
testInfo: {
  fontSize: window.innerWidth <= 768 ? '11px' : '15px', // Smaller on mobile
  fontWeight: 'bold',
  color: '#e0e0e0',
  whiteSpace: 'nowrap', // Prevent text wrapping
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: window.innerWidth <= 768 ? '120px' : '300px', // Limit width on mobile
},
  
  timeSection: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center', // Add this
  gap: '2px', // Reduced from 3px
  width: '100%', // Add this
},

  
  timeLabel: {
  display: 'flex',
  alignItems: 'center',
  gap: window.innerWidth <= 768 ? '2px' : '6px', // Use window.innerWidth instead
},
  
  clockIcon: {
    fontSize: '20px',
    marginTop: '12px',
  },
  
  timeLabelText: {
    fontSize: '14px',
    color: '#bdc3c7',
    marginBottom: '2px',
  },
  
  timeDisplay: {
    fontSize: '16px',
    fontWeight: '650',
    color: 'white',
    fontFamily: 'monospace',
    marginBottom: '10px',
  },
  
 questionSectionContainer: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end', // Right align for English
  gap: '2px',
  padding: '5px 0',
  marginRight: '10px', // Add right margin to push to corner
},
  
questionInfo: {
  display: 'flex',
  alignItems: 'center',
  gap: '2px',
  justifyContent: 'flex-end',
  width: '100%',
},
  questionLabel: {
  fontSize: window.innerWidth <= 768 ? '12px' : '16px', // Smaller on mobile
  color: '#bdc3c7',
},
  
sectionInfo: {
  display: 'flex',
  alignItems: 'center',
  gap: '2px',
  justifyContent: 'flex-end',
  width: '100%',
},
  
 sectionLabel: {
  fontSize: window.innerWidth <= 768 ? '12px' : '16px', // Smaller on mobile
  color: '#bdc3c7',
},
  
numberDisplay: {
  fontSize: window.innerWidth <= 768 ? '13px' : '16px', // Smaller on mobile
  color: 'white',
  fontWeight: 'normal',
  backgroundColor: 'transparent',
  width: 'auto',
  height: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0',
  minWidth: '20px', // Add fixed minimum width
},
  
 mainContainer: {
    display: 'flex',
    gap: window.innerWidth <= 768 ? '5px' : '8px',
    marginBottom: '0',
    flex: 1,
    minHeight: '0',
    padding: window.innerWidth <= 768 ? '5px' : '10px',
    backgroundColor: 'white',
    // CHANGE: Remove overflow hidden, allow it to expand
    overflow: 'visible',
    // CHANGE: Use flexible height instead of fixed
    height: 'auto',
    minHeight: window.innerWidth <= 768 ? 'calc(100vh - 180px)' : 'calc(100vh - 150px)',
    
  },questionNumbersContainer: {
  display: 'flex',
  flexDirection: 'column',
  gap: window.innerWidth <= 768 ? '3px' : '6px',
  width: '100%',
  alignItems: 'center',
  flex: 1,
  paddingRight: '5px',
  minHeight: 'min-content',
  overflowY: 'auto',
  // CHANGE: Add different padding for web vs mobile
  maxHeight: window.innerWidth <= 768 ? 'calc(100vh - 160px)' : 'calc(100vh - 160px)',
  scrollbarWidth: '2px',
  scrollbarColor: '#888 #f1f1f1',
  // ADD: More padding at bottom for web view
  paddingBottom: window.innerWidth <= 768 ? '5px' : '15px', // Added more for web
},
  questionNumberCircle: {
    width: window.innerWidth <= 768 ? '18px' : '30px', // Even smaller on mobile
    height: window.innerWidth <= 768 ? '18px' : '30px', // Even smaller on mobile
    borderRadius: '4px',
    backgroundColor: '#208873ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: window.innerWidth <= 768 ? '8px' : '12px', // Even smaller font on mobile
    cursor: 'pointer',
    transition: 'all 0.3s',
    color: 'white',
    fontWeight: 'bold',
  },

  
  activeQuestionCircle: {
    backgroundColor: '#2196F3',
    color: 'white',
    transform: 'scale(1.05)',
    boxShadow: '0 0 5px rgba(33, 150, 243, 0.4)',
  },
  
  answeredQuestionCircle: {
    backgroundColor: '#000000',
    color: 'white',
  },
  contentWrapper: {
  flex: 1,
  backgroundColor: '#fff',
  borderRadius: '5px',
  display: 'flex',
  flexDirection: 'column',
  border: '2px solid #000',
  padding: window.innerWidth <= 768 ? '6px' : '15px',
  gap: window.innerWidth <= 768 ? '3px' : '15px',
  margin: '0px',
  marginBottom: window.innerWidth <= 768 ? '0px' :'50px',
  // CHANGE THIS LINE:
  // Remove height calculation and use minHeight instead
  minHeight: window.innerWidth <= 768 ? 'calc(100vh - 180px)' : 'calc(100vh - 178px)',
  // Add overflow visible to show full border
  overflow: 'visible',
},
  
optionsArea: {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#fff',
  gap: window.innerWidth <= 768 ? '2px' : '8px',
  // CHANGE THIS: Use minHeight instead of maxHeight
  minHeight: window.innerWidth <= 768 ? 'calc(100vh - 220px)' : 'calc(100vh - 150px)',
  padding: window.innerWidth <= 768 ? '1px 0' : '5px 0',
  marginTop: window.innerWidth <= 768 ? '2px' : '10px',
  // Add overflow visible
  overflow: 'visible',
},
  
   questionContent: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    height: 'auto', // Changed from 100% to auto
  },
  
questionText: {
  fontSize: window.innerWidth <= 768 ? '12px' : '16px', // Reduced from 13px
  color: '#2c3e50',
  lineHeight: window.innerWidth <= 768 ? '1.3' : '1.6', // Reduced from 1.4
  margin: 0,
  fontWeight: '500',
},

optionsArea: {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#fff',
  gap: window.innerWidth <= 768 ? '2px' : '8px', // Reduced from 4px to 2px
  maxHeight: window.innerWidth <= 768 ? 'calc(100vh - 220px)' : 'calc(100vh - 150px)',
  padding: window.innerWidth <= 768 ? '1px 0' : '5px 0', // Reduced from 2px 0
  marginTop: window.innerWidth <= 768 ? '2px' : '10px', // Reduced from 5px to 2px
},
 optionRow: {
    display: 'flex',
    alignItems: 'center',
    padding: window.innerWidth <= 768 ? '4px 6px' : '8px', // Further reduced on mobile
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: 'white',
    minHeight: window.innerWidth <= 768 ? '40px' : '55px', // Further reduced on mobile
    border: '2px solid #000',
    flexShrink: 0,
    position: 'relative',
  },
  
  selectedOptionRow: {
    backgroundColor: '#f8ec7cff',
    border: '2px solid #ff9800',
    boxShadow: '0 2px 8px rgba(255, 241, 118, 0.3)',
  },
  
  optionLeft: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '50px',
    flexShrink: 0,
  },
  
  optionLetter: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
  },
  
  optionRight: {
    flex: 1,
    padding: '0 10px',
    overflow: 'hidden',
  },
  
    optionText: {
    fontSize: window.innerWidth <= 768 ? '12px' : '15px', // Smaller on mobile
    color: '#333',
    lineHeight: window.innerWidth <= 768 ? '1.3' : '1.5', // Tighter on mobile
    wordBreak: 'break-word',
  },
  
  noQuestions: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    maxHeight: '100vh',
    overflow: 'auto',
  },
  
 bottomFixedNav: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    right: '0',
    backgroundColor: 'black',
    color: 'white',
    padding: window.innerWidth <= 768 ? '5px 15px' : '10px 30px', // Smaller on mobile
    height: window.innerWidth <= 768 ? '45px' : '60px', // Smaller on mobile
    minHeight: window.innerWidth <= 768 ? '45px' : '60px', // Smaller on mobile
    maxHeight: window.innerWidth <= 768 ? '45px' : '60px', // Smaller on mobile
    boxShadow: '0 -2px 10px rgba(0,0,0,0.2)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
  },
  
  bottomFixedNavContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    width: '100%',
  },
   backButtonFixed: {
    backgroundColor: '#2f8878ff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: window.innerWidth <= 768 ? '6px 15px' : '8px 20px', // Smaller on mobile
    fontSize: window.innerWidth <= 768 ? '13px' : '14px', // Smaller font
    fontWeight: 'bold',
    cursor: 'pointer',
    height: window.innerWidth <= 768 ? '35px' : '40px', // Smaller on mobile
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonFixed: {
    backgroundColor: '#208873ff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: window.innerWidth <= 768 ? '6px 15px' : '8px 20px', // Smaller on mobile
    fontSize: window.innerWidth <= 768 ? '13px' : '14px', // Smaller font
    fontWeight: 'bold',
    cursor: 'pointer',
    height: window.innerWidth <= 768 ? '35px' : '40px', // Smaller on mobile
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  backButtonText: {
    display: 'block',
  },
  
  nextButtonText: {
    display: 'block',
  },
};

// Add these mobile-specific styles after your existing styles object
const mobileStyles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#ffffff',
    minHeight: '100vh',
    padding: '0',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden',
    // ADD: Allow vertical scrolling for the entire page
    overflowY: 'auto',
    // CHANGE: Increased bottom padding for bottom navbar
    paddingBottom: window.innerWidth <= 768 ? '60px' : '70px',
  },
 
topNav: {
  display: 'flex',
  flexDirection: 'column', // Stack vertically on mobile
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'black',
  color: 'white',
  padding: '4px 8px', // REDUCED from '5px 10px'
  marginBottom: '0',
  minHeight: '65px', // ADD THIS - set fixed height
  maxHeight: '65px', // ADD THIS - set fixed height
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  gap: '4px', // REDUCED from '8px'
},
 topNavLeft: {
    width: '100%',
    justifyContent: 'center',
    margin: '5px 0',
  },
   topNavCenter: {
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center', // Add this
  margin: '5px 0',
  display: 'flex',
  flexDirection: 'column', // Add this to ensure vertical stacking
},
  
  topNavRight: {
    width: '100%',
    justifyContent: 'center',
    margin: '5px 0',
  },
  
 progressSection: {
  width: '100%',
  flexDirection: 'column',
  gap: '0px', // Reduce from 10px to 5px
  alignItems: 'center',
  marginBottom: '0', // Add this to reduce any extra margin
},

// In mobileStyles object, replace the existing sectionCompleteButton:
sectionCompleteButton: {
  backgroundColor: '#075c4bff',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  padding: '10px 12px', // Reduced padding
  fontSize: '12px', // Smaller font for mobile
  fontWeight: 'bold',
  cursor: 'pointer',
  height: '40px', // Reduced height
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'normal', // CHANGED from 'nowrap' to 'normal'
  minWidth: '100%', // Changed to 100% for mobile
  maxWidth: '100%', // Added maxWidth
  boxSizing: 'border-box',
  textDecoration: 'none',
  outline: 'none',
  textAlign: 'center', // Added textAlign
  wordWrap: 'break-word', // Added for text wrapping
},
  
  progressBarContainer: {
    width: '100%',
    marginTop: '2px',
    justifyContent: 'center',
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },
  
secondaryNav: {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#208873ff',
  color: 'white',
  padding: window.innerWidth <= 768 ? '6px 10px' : '8px 30px', // Reduced mobile padding
  minHeight: window.innerWidth <= 768 ? '30px' : '30px',
  maxHeight: window.innerWidth <= 768 ? '30px' : '30px',
  fontSize: window.innerWidth <= 768 ? '12px' : '15px',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  // FIX: Remove flex-direction column and use row with wrap
  flexDirection: 'row', // Changed from 'column'
  flexWrap: 'wrap', // Allow wrapping
  gap: '3px', // Small gap between items
},
  
secondaryNavLeft: {
  width: 'auto', // Changed from '100%' to 'auto'
  justifyContent: 'flex-start',
  textAlign: 'left',
  flex: '1 1 45%', // Flexible width
  minWidth: '45%', // Minimum width
},

secondaryNavRight: {
  width: 'auto', // Changed from '100%' to 'auto'
  justifyContent: 'flex-start',
  textAlign: 'left',
  flex: '1 1 45%', // Flexible width
  minWidth: '45%', // Minimum width
},
  
  // Add these specific styles to reduce overall navbar height
 timeSection: {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '2px 0 0', // Simplified margin
  textAlign: 'center',
  padding: '0', // Add this
},
  
  timeLabel: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '3px',
  marginBottom: '0', // Remove any bottom margin
  width: '100%',
  textAlign: 'center',
},
  
timeDisplay: {
  fontSize: '16px',
  fontWeight: 'bold',
  color: 'white',
  fontFamily: 'monospace',
  margin: '0', // Changed to 0 for both top and bottom
  textAlign: 'center',
  width: '100%',
  lineHeight: '1',
},

timeLabelText: {
  fontSize: '11px',
  color: '#bdc3c7',
  margin: '0', // Changed to 0
  textAlign: 'center',
  padding: '0',
  lineHeight: '1',
  width: '100%', // Add this
},
  
clockIcon: {
  fontSize: '14px',
  margin: '0', // Changed to 0
  display: 'inline-block',
  lineHeight: '1',
  verticalAlign: 'middle', // Add this
},
  
  questionSectionContainer: {
  gap: '3px',
  padding: '2px 0',
  marginRight: '5px',
},
  
  questionInfo: {
  gap: '5px',
  justifyContent: 'flex-end',
},
  
sectionInfo: {
  gap: '5px',
  justifyContent: 'flex-end',
},
  
  // ... rest of your mobileStyles
};
export default UserTest;

















// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { ALL_CATEGORIES_DATA } from '../data/allCategories';
// import '../components.css';
// import dataStorage from '../utils/dataStorage';
// import { useLanguage } from '../context/LanguageContext';

// function UserTest({ user, saveAppData, appData }) {
//   const { category } = useParams();
//   const navigate = useNavigate();
//   const { language } = useLanguage();
  
//   // Mobile detection
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 768);
//     };
    
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [timeLeft, setTimeLeft] = useState(30 * 60);
//   const [testSubmitted, setTestSubmitted] = useState(false);
//   const [showThankYou, setShowThankYou] = useState(false);
  
//   const handleManualSubmit = () => {
//     if (testSubmitted) return;
//     handleSubmitTest();
//   };

//   const handleNextQuestion = () => {
//     if (currentQuestion < totalQuestions - 1) {
//       setCurrentQuestion(currentQuestion + 1);
//     }
//   };

//   const handlePreviousQuestion = () => {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(currentQuestion - 1);
//     }
//   };

//   const getCategoryQuestions = () => {
//     if (ALL_CATEGORIES_DATA[category]) {
//       return ALL_CATEGORIES_DATA[category].questions || [];
//     }
//     return [];
//   };
  
//   const categoryQuestions = getCategoryQuestions();
//   const totalQuestions = categoryQuestions.length;

//   useEffect(() => {
//     if (!ALL_CATEGORIES_DATA[category]) {
//       navigate('/dashboard', { replace: true });
//       return;
//     }
    
//     if (totalQuestions === 0) {
//       const timer = setTimeout(() => {
//         navigate('/dashboard', { replace: true });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [category, totalQuestions, navigate]);

//   const getCategoryName = () => {
//     if (ALL_CATEGORIES_DATA[category]) {
//       if (language === 'english') {
//         return ALL_CATEGORIES_DATA[category].name || category;
//       } else {
//         return ALL_CATEGORIES_DATA[category].urduName || 
//                ALL_CATEGORIES_DATA[category].name || 
//                category;
//       }
//     }
//     return category;
//   };

//   const calculateProgress = () => {
//     const answeredQuestions = Object.keys(selectedAnswers).length;
//     return totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;
//   };

//   useEffect(() => {
//     if (timeLeft > 0 && !testSubmitted) {
//       const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
//       return () => clearTimeout(timer);
//     } else if (timeLeft === 0 && !testSubmitted) {
//       handleSubmitTest();
//     }
//   }, [timeLeft, testSubmitted]);

//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//   };

//   const handleAnswerSelect = (questionIndex, answerIndex) => {
//     setSelectedAnswers({
//       ...selectedAnswers,
//       [questionIndex]: answerIndex
//     });
//   };

//   const handleSubmitTest = () => {
//     if (testSubmitted) return;
    
//     let score = 0;
//     categoryQuestions.forEach((question, index) => {
//       if (selectedAnswers[index] === question.correctAnswer) {
//         score++;
//       }
//     });

//     const testResult = {
//       userId: user.id,
//       userName: user.name,
//       category: category,
//       categoryName: getCategoryName(),
//       score: score,
//       total: totalQuestions,
//       percentage: totalQuestions > 0 ? (score / totalQuestions) * 100 : 0,
//       status: score >= totalQuestions * 0.6 ? 'Passed' : 'Failed',
//       timeTaken: 30 * 60 - timeLeft
//     };
    
//     const success = dataStorage.addTestResult(testResult);
    
//     if (success) {
//       setTestSubmitted(true);
//       setShowThankYou(true);
//     } else {
//       alert(language === 'english' ? 'Error saving test results. Please try again.' : 'ٹیسٹ نتائج محفوظ کرنے میں خرابی۔ براہ کرم دوبارہ کوشش کریں۔');
//     }
//   };
  
//   const currentQ = categoryQuestions[currentQuestion];
//   const progressPercentage = calculateProgress();

//   if (showThankYou) {
//     return (
//       <div style={styles.thankYouContainer}>
//         <div style={styles.thankYouCard}>
//           <h1 style={styles.thankYouTitle}>
//             {language === 'english' ? 'Thank You!' : 'شکریہ!'}
//           </h1>
//           <p style={styles.thankYouMessage}>
//             {language === 'english' 
//               ? `Your test for ${getCategoryName()} has been completed. Your results are pending.`
//               : `آپ کا ٹیسٹ ${getCategoryName()} کے لیے مکمل ہو چکا ہے۔ آپ کے نتائج کا انتظار ہے۔`
//             }
//           </p>
//           <div style={styles.additionalInfo}>
//             <p style={styles.infoText}>
//               {language === 'english'
//                 ? 'You will be notified of your results soon.'
//                 : 'آپ کو جلد ہی اپنے نتائج سے آگاہ کر دیا جائے گا۔'
//               }
//             </p>
//             <p style={styles.infoText}>
//               {language === 'english'
//                 ? 'Please return to your dashboard.'
//                 : 'براہ کرم اپنے ڈیش بورڈ پر واپس جائیں۔'
//               }
//             </p>
//           </div>
//           <button 
//             onClick={() => navigate('/dashboard', { replace: true })}
//             style={styles.backButton}
//           >
//             {language === 'english' ? 'Back to Dashboard' : 'ڈیش بورڈ پر واپس جائیں'}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (totalQuestions === 0) {
//     return (
//       <div style={{
//         ...styles.noQuestions,
//         direction: language === 'english' ? 'ltr' : 'rtl',
//         textAlign: language === 'english' ? 'left' : 'right'
//       }}>
//         <h2>
//           {language === 'english'
//             ? 'No questions available for this category'
//             : 'اس زمرے کے لیے کوئی سوالات دستیاب نہیں ہیں'
//           }
//         </h2>
//         <p>
//           {language === 'english'
//             ? 'Redirecting to dashboard...'
//             : 'ڈیش بورڈ پر ری ڈائریکٹ کیا جا رہا ہے...'
//           }
//         </p>
//         <button onClick={() => navigate('/dashboard', { replace: true })}>
//           {language === 'english' ? 'Go to Dashboard Now' : 'ابھی ڈیش بورڈ پر جائیں'}
//         </button>
//       </div>
//     );
//   }

//   const contentDirection = language === 'english' ? 'row' : 'row-reverse';
//   const questionSidebarOrder = language === 'english' ? 1 : 0;
//   const contentWrapperOrder = language === 'english' ? 0 : 1;

//   return (
//     <div style={{
//       ...styles.container,
//       direction: language === 'english' ? 'ltr' : 'rtl',
//       paddingBottom: window.innerWidth <= 768 ? '60px' : '80px'
//     }}>
//       {/* Top Navigation Bar - ONLY THIS PART IS MODIFIED */}
//       {isMobile ? (
//         // MOBILE VERSION - Two rows
    
    
    
    

        
        
        
//         <div style={{
//     backgroundColor: 'black',
//     color: 'white',
//     padding: '8px 10px',
//     height: '70px',
//     boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
//     position: 'sticky',
//     top: 0,
//     zIndex: 1000,
//   }}>
    
//     {/* Row 1: Complete Button + Question/Section */}
//     <div style={{
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexDirection: language === 'english' ? 'row' : 'row-reverse',
//       marginBottom: '8px',
//     }}>
      
//       {/* Complete Button */}
//       <button
//         onClick={handleManualSubmit}
//         style={{
//           backgroundColor: 'rgb(25, 138, 113)',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           padding: '6px 12px',
//           fontSize: '11px',
//           fontWeight: 'bold',
//           cursor: 'pointer',
//           height: '28px',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           whiteSpace: 'nowrap',
//           minWidth: '110px',
//         }}
//       >
//         {language === 'english' ? 'Complete Section' : 'سیکشن مکمل کریں'}
//       </button>

//       {/* Question & Section (Vertical) */}
//       <div style={{
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: language === 'english' ? 'flex-end' : 'flex-start',
//         fontSize: '11px',
//         lineHeight: '1.2',
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//           <span style={{ color: '#bdc3c7' }}>
//             {language === 'english' ? 'Q:' : 'سوال:'}
//           </span>
//           <span style={{ fontWeight: 'bold' }}>{currentQuestion + 1}</span>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//           <span style={{ color: '#bdc3c7' }}>
//             {language === 'english' ? 'Sec:' : 'سیکشن:'}
//           </span>
//           <span style={{ fontWeight: 'bold' }}>1</span>
//         </div>
//       </div>
//     </div>

//     {/* Row 2: Progress + CENTERED Time + Progress Percentage */}
//     <div style={{
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexDirection: language === 'english' ? 'row' : 'row-reverse',
//     }}>

//       {/* Progress Bar on Left */}
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: '6px',
//         flex: 1,
//         justifyContent: language === 'english' ? 'flex-start' : 'flex-end'
//       }}>
//         <div style={{
//           width: '70px',
//           height: '5px',
//           backgroundColor: '#bdbfc4',
//           borderRadius: '3px',
//           overflow: 'hidden',
//         }}>
//           <div style={{
//             height: '100%',
//             width: `${progressPercentage}%`,
//             backgroundColor: '#075c4bff',
//           }} />
//         </div>
//       </div>

//       {/* CENTERED Time Display */}
//       <div style={{
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         flex: 1,
//       }}>
//         <div style={{ 
//           display: 'flex', 
//           alignItems: 'center', 
//           gap: '4px',
//           fontSize: '11px',
//           color: '#bdc3c7',
//           marginBottom: '2px'
//         }}>
//           <span>
//             {language === 'english' ? 'Remaining Time' : 'سیکشن کا باقی وقت'}
//           </span>
//           <span style={{ fontSize: '12px' }}>🕐</span>
//         </div>
//         <div style={{
//           fontSize: '15px',
//           fontWeight: '650',
//           color: 'white',
//           fontFamily: 'monospace',
//         }}>
//           {formatTime(timeLeft)}
//         </div>
//       </div>

//       {/* Progress Percentage on Right */}
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: language === 'english' ? 'flex-end' : 'flex-start',
//         flex: 1,
//       }}>
//         <span style={{ 
//           fontSize: '12px', 
//           color: '#bdc3c7',
//           minWidth: '35px',
//           textAlign: 'center'
//         }}>
//           {Math.round(progressPercentage)}%
//         </span>
//       </div>
//     </div>
//   </div>
// ) : (
//         // DESKTOP VERSION - Your original code
//         <div style={{
//           ...styles.topNav,
//           flexDirection: language === 'english' ? 'row' : 'row-reverse'
//         }}>
//           <div style={{
//             ...styles.topNavLeft,
//             justifyContent: language === 'english' ? 'flex-start' : 'flex-end',
//             order: language === 'english' ? 1 : 3
//           }}>
//             <div style={{
//               ...styles.progressSection,
//               flexDirection: language === 'english' ? 'row' : 'row',
//               alignItems: 'center',
//               justifyContent: 'flex-start',
//               flexWrap: 'nowrap',
//             }}>
//               <button 
//                 style={{
//                   ...styles.sectionCompleteButton,
//                   ...(window.innerWidth <= 768 ? { 
//                     flexShrink: 0,
//                     marginRight: '8px',
//                     marginLeft: '5px',
//                   } : {})
//                 }}
//                 onClick={handleManualSubmit}
//               >
//                 <span style={styles.sectionCompleteText}>
//                   {language === 'english' ? 'Complete Section' : 'سیکشن مکمل کریں'}
//                 </span>
//               </button>
//               <div style={{
//                 ...styles.progressBarContainer,
//                 flexDirection: language === 'english' ? 'row' : 'row-reverse',
//                 flexShrink: 1,
//                 minWidth: '120px',
//               }}>
//                 <div style={styles.progressBarBackground}>
//                   <div 
//                     style={{
//                       ...styles.progressBarFill,
//                       width: `${progressPercentage}%`,
//                       backgroundColor: '#075c4bff'
//                     }}
//                   />
//                 </div>
//                 <span style={styles.progressText}>
//                   {Math.round(progressPercentage)}%
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div style={{
//             ...styles.topNavCenter,
//             order: 2
//           }}>
//             <div style={styles.timeSection}>
//               <div style={styles.timeLabel}>
//                 <span style={styles.timeLabelText}>
//                   {language === 'english' ? 'Remaining Time' : 'سیکشن کا باقی وقت'}
//                 </span>
//                 <span style={styles.clockIcon}>🕐</span>
//               </div>
//               <div style={styles.timeDisplay}>
//                 {formatTime(timeLeft)}
//               </div>
//             </div>
//           </div>
          
//           <div style={{
//             ...styles.topNavRight,
//             justifyContent: language === 'english' ? 'flex-end' : 'flex-start',
//             order: language === 'english' ? 3 : 1,
//             marginLeft: language === 'urdu' ? '20px' : '0',
//             paddingRight: language === 'urdu' ? '10px' : 'inherit'
//           }}>
//             <div style={{
//               ...styles.questionSectionContainer,
//               alignItems: language === 'english' ? 'flex-end' : 'flex-start',
//               flexDirection: language === 'english' ? 'column' : 'column-reverse',
//               marginRight: language === 'urdu' ? 'auto' : '0'
//             }}>
//               <div style={styles.sectionInfo}>
//                 <span style={styles.sectionLabel}>
//                   {language === 'english' ? 'Section:' : 'سیکشن:'}
//                 </span>
//                 <span style={styles.numberDisplay}>1</span>
//               </div>
//               <div style={styles.questionInfo}>
//                 <span style={styles.questionLabel}>
//                   {language === 'english' ? 'Question:' : 'سوال:'}
//                 </span>
//                 <span style={styles.numberDisplay}>{currentQuestion + 1}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
      
//       {/* REST OF YOUR CODE - EXACTLY AS BEFORE */}
//       <div style={{
//         ...styles.secondaryNav,
//         flexDirection: language === 'english' ? 'row' : 'row-reverse'
//       }}>
//         {language === 'english' ? (
//           <>
//             <div style={{
//               ...styles.secondaryNavLeft,
//               justifyContent: language === 'english' ? 'flex-start' : 'flex-end'
//             }}>
//               <span style={styles.candidateText}>
//                 {language === 'english' ? 'Candidate:' : 'امیدوار:'}
//               </span>
//               <span style={styles.userName}>{user.name}</span>
//             </div>
            
//             <div style={{
//               ...styles.secondaryNavRight,
//               justifyContent: language === 'english' ? 'flex-end' : 'flex-start'
//             }}>
//               <span style={styles.testText}>
//                 {language === 'english' ? 'Test:' : 'ٹیسٹ:'}
//               </span>
//               <span style={styles.testInfo}>
//                 {language === 'english' ? `English- ${getCategoryName()}` : getCategoryName()}
//               </span>
//             </div>
//           </>
//         ) : (
//           <>
//             <div style={{
//               ...styles.secondaryNavLeft,
//               justifyContent: language === 'english' ? 'flex-start' : 'flex-end'
//             }}>
//               <span style={styles.testText}>
//                 {language === 'english' ? 'Test:' : 'ٹیسٹ:'}
//               </span>
//               <span style={styles.testInfo}>
//                 {language === 'english' ? `English- ${getCategoryName()}` : `اردو- ${getCategoryName()}`}
//               </span>
//             </div>
            
//             <div style={{
//               ...styles.secondaryNavRight,
//               justifyContent: language === 'english' ? 'flex-end' : 'flex-start'
//             }}>
//               <span style={styles.candidateText}>
//                 {language === 'english' ? 'Candidate:' : 'امیدوار:'}
//               </span>
//               <span style={styles.userName}>{user.name}</span>
//             </div>
//           </>
//         )}
//       </div>
      
//       <div style={{
//         ...styles.mainContainer,
//         flexDirection: contentDirection
//       }}>
//         <div style={{
//           ...styles.questionSidebar,
//           order: questionSidebarOrder
//         }}>
//           <div style={styles.questionNumbersContainer}>
//             {Array.from({ length: totalQuestions }, (_, i) => (
//               <div 
//                 key={i} 
//                 style={{
//                   ...styles.questionNumberCircle,
//                   ...(i === currentQuestion ? styles.activeQuestionCircle : {}),
//                   ...(selectedAnswers[i] !== undefined ? styles.answeredQuestionCircle : {})
//                 }}
//                 onClick={() => setCurrentQuestion(i)}
//               >
//                 {i + 1}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={{
//           ...styles.contentWrapper,
//           order: contentWrapperOrder
//         }}>
//           <div style={styles.questionArea}>
//             <div style={styles.questionContent}>
//               <p style={{
//                 ...styles.questionText,
//                 textAlign: language === 'english' ? 'left' : 'right',
//                 direction: language === 'english' ? 'ltr' : 'rtl'
//               }}>
//                 {language === 'english' 
//                   ? (currentQ.englishText || currentQ.text)
//                   : currentQ.text}
//               </p>
//             </div>
//           </div>
          
//           <div style={styles.optionsArea}>
//             {(language === 'english' ? (currentQ.englishOptions || currentQ.options) : currentQ.options)
//               .map((option, index) => (
//               <div 
//                 key={index} 
//                 style={{
//                   ...styles.optionRow,
//                   ...(selectedAnswers[currentQuestion] === index ? styles.selectedOptionRow : {}),
//                   flexDirection: language === 'english' ? 'row' : 'row-reverse',
//                   marginLeft: language === 'english' ? '0' : '50px',
//                   marginRight: language === 'english' ? '50px' : '0'
//                 }}
//                 onClick={() => handleAnswerSelect(currentQuestion, index)}
//               >
//                 <div style={{
//                   ...styles.optionLeft,
//                   position: 'absolute',
//                   left: language === 'english' ? 'auto' : '-45px',
//                   right: language === 'english' ? '-45px' : 'auto'
//                 }}>
//                   <span style={styles.optionLetter}>
//                     {['A', 'B', 'C', 'D'][index]}
//                   </span>
//                 </div>
                
//                 <div style={styles.optionRight}>
//                   <span style={{
//                     ...styles.optionText,
//                     textAlign: language === 'english' ? 'left' : 'right',
//                     direction: language === 'english' ? 'ltr' : 'rtl'
//                   }}>
//                     {option}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={styles.bottomFixedNav}>
//         <div style={{
//           ...styles.bottomFixedNavContent,
//           justifyContent: language === 'english' ? 'flex-start' : 'flex-end',
//           flexDirection: language === 'english' ? 'row' : 'row-reverse'
//         }}>
//           {language === 'english' ? (
//             <>
//               <button 
//                 style={styles.backButtonFixed}
//                 onClick={handlePreviousQuestion}
//               >
//                 <span style={styles.backButtonText}>
//                   ‹ Previous
//                 </span>
//               </button>
              
//               <button 
//                 style={styles.nextButtonFixed}
//                 onClick={handleNextQuestion}
//               >
//                 <span style={styles.nextButtonText}>
//                   Next ›
//                 </span>
//               </button>
//             </>
//           ) : (
//             <>
//               <button 
//                 style={styles.backButtonFixed}
//                 onClick={handlePreviousQuestion}
//               >
//                 <span style={styles.backButtonText}>
//                   › واپس پیچھے
//                 </span>
//               </button>
              
//               <button 
//                 style={styles.nextButtonFixed}
//                 onClick={handleNextQuestion}
//               >
//                 <span style={styles.nextButtonText}>
//                   اگلا ‹
//                 </span>
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // KEEP ALL YOUR ORIGINAL STYLES EXACTLY AS THEY WERE
// const styles = {
//   container: {
//     fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//     backgroundColor: '#ffffff',
//     minHeight: '100vh',
//     padding: '0',
//     display: 'flex',
//     flexDirection: 'column',
//     overflowX: 'hidden',
//     // ADD: Allow vertical scrolling for the entire page
//     overflowY: 'auto',
//     // CHANGE: Increased bottom padding for bottom navbar
//     paddingBottom: window.innerWidth <= 768 ? '60px' : '70px',
//   },
 
//   topNav: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: 'black',
//     color: 'white',
//     padding: '10px 30px',
//     marginBottom: '0',
//     minHeight: '65px',
//     maxHeight: '65px',
//     boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//   },
  
//   topNavLeft: {
//     display: 'flex',
//     alignItems: 'center',
//     flex: 1,
//     minWidth: 0,
//   },
  
//   topNavCenter: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     flex: 1,
//     minWidth: 0,
//   },
  
//   topNavRight: {
//     display: 'flex',
//     alignItems: 'center',
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'flex-end',
//   },
  
//   progressSection: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px',
//     width: '100%',
//     flexWrap: 'nowrap',
//   },
  
//   sectionCompleteButton: {
//     backgroundColor: 'rgb(25, 138, 113)',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     padding: '12px 20px',
//     fontSize: '16px',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//     transition: 'all 0.3s',
//     height: '45px',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     whiteSpace: 'nowrap',
//     minWidth: '140px',
//   },
  
//   sectionCompleteText: {
//     display: 'block',
//   },
  
//   thankYouContainer: {
//     textAlign: 'center',
//     padding: '40px 20px',
//     backgroundColor: '#f5f5f5',
//     minHeight: '100vh',
//     maxHeight: '100vh',
//     overflow: 'auto',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
  
//   thankYouCard: {
//     backgroundColor: 'white',
//     maxWidth: '500px',
//     margin: '0 auto',
//     padding: '40px',
//     borderRadius: '15px',
//     boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//   },
  
//   thankYouIcon: {
//     fontSize: '60px',
//     marginBottom: '20px',
//     color: '#075c4bff',
//   },
  
//   thankYouTitle: {
//     color: '#2c3e50',
//     fontSize: '32px',
//     marginBottom: '20px',
//     fontWeight: 'bold',
//   },
  
//   thankYouMessage: {
//     color: '#555',
//     fontSize: '18px',
//     lineHeight: '1.6',
//     marginBottom: '25px',
//   },
  
//   additionalInfo: {
//     backgroundColor: '#f8f9fa',
//     padding: '20px',
//     borderRadius: '10px',
//     marginBottom: '30px',
//   },
  
//   infoText: {
//     color: '#666',
//     fontSize: '16px',
//     lineHeight: '1.5',
//     margin: '8px 0',
//   },
  
//   backButton: {
//     padding: '12px 30px',
//     backgroundColor: '#2f8878ff',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '16px',
//     cursor: 'pointer',
//     fontWeight: 'bold',
//     marginTop: '15px',
//     transition: 'all 0.3s ease',
//     display: 'block',
//     margin: '0 auto',
//   },
  
//   progressBarContainer: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//     width: '150px',
//   },
  
//   progressBarBackground: {
//     flex: 1,
//     height: '8px',
//     backgroundColor: '#bdbfc4ff',
//     borderRadius: '3px',
//     overflow: 'hidden',
//   },
  
//   progressBarFill: {
//     height: '100%',
//     borderRadius: '3px',
//     transition: 'width 0.3s ease',
//   },
  
//   progressText: {
//     fontSize: '14px',
//     color: '#bdc3c7',
//     minWidth: '35px',
//     textAlign: 'center',
//   },
  
//   secondaryNav: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#208873ff',
//     color: 'white',
//     padding: window.innerWidth <= 768 ? '8px 15px' : '8px 30px',
//     minHeight: window.innerWidth <= 768 ? '35px' : '30px',
//     maxHeight: window.innerWidth <= 768 ? '35px' : '30px',
//     boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
//     flexWrap: window.innerWidth <= 768 ? 'wrap' : 'nowrap',
//     gap: window.innerWidth <= 768 ? '5px' : '0',
//   },
  
//   secondaryNavLeft: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: window.innerWidth <= 768 ? '8px' : '10px',
//     flex: 1,
//     minWidth: window.innerWidth <= 768 ? '45%' : 'auto',
//     justifyContent: window.innerWidth <= 768 ? 'flex-start' : 'flex-start',
//     textAlign: 'left',
//   },

//   secondaryNavRight: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: window.innerWidth <= 768 ? '8px' : '10px',
//     flex: 1,
//     minWidth: window.innerWidth <= 768 ? '45%' : 'auto',
//     justifyContent: window.innerWidth <= 768 ? 'flex-start' : 'flex-end',
//     textAlign: 'left',
//   },
  
//   candidateText: {
//     fontSize: window.innerWidth <= 768 ? '11px' : '15px',
//     fontWeight: 'bold',
//     color: '#e0e0e0',
//     whiteSpace: 'nowrap',
//   },
  
//   userName: {
//     fontSize: window.innerWidth <= 768 ? '11px' : '15px',
//     fontWeight: 'bold',
//     color: '#e0e0e0',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     maxWidth: window.innerWidth <= 768 ? '100px' : '200px',
//   },
  
//   testText: {
//     color: '#e0e0e0',
//     fontSize: window.innerWidth <= 768 ? '11px' : '15px',
//     fontWeight: 'bold',
//     whiteSpace: 'nowrap',
//   },
  
//   testInfo: {
//     fontSize: window.innerWidth <= 768 ? '11px' : '15px',
//     fontWeight: 'bold',
//     color: '#e0e0e0',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     maxWidth: window.innerWidth <= 768 ? '120px' : '300px',
//   },
  
//   timeSection: {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     gap: '3px',
//   },
  
//   timeLabel: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '6px',
//   },
  
//   clockIcon: {
//     fontSize: '20px',
//     marginTop: '12px',
//   },
  
//   timeLabelText: {
//     fontSize: '14px',
//     color: '#bdc3c7',
//     marginBottom: '2px',
//   },
  
//   timeDisplay: {
//     fontSize: '16px',
//     fontWeight: '650',
//     color: 'white',
//     fontFamily: 'monospace',
//     marginBottom: '10px',
//   },
  
//   questionSectionContainer: {
//     display: 'flex',
//     gap: '5px',
//   },
  
//   questionInfo: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//   },
  
//   questionLabel: {
//     fontSize: '14px',
//     color: '#bdc3c7',
//   },
  
//   sectionInfo: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//   },
  
//   sectionLabel: {
//     fontSize: '14px',
//     color: '#bdc3c7',
//   },
  
//   numberDisplay: {
//     fontSize: '16px',
//     color: 'white',
//     fontWeight: 'normal',
//     backgroundColor: 'transparent',
//     width: 'auto',
//     height: 'auto',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '0',
//   },
  
//   mainContainer: {
//     display: 'flex',
//     gap: window.innerWidth <= 768 ? '5px' : '8px',
//     marginBottom: '0',
//     flex: 1,
//     minHeight: '0',
//     padding: window.innerWidth <= 768 ? '5px' : '10px',
//     backgroundColor: 'white',
//     overflow: 'visible',
//     height: 'auto',
//     minHeight: window.innerWidth <= 768 ? 'calc(100vh - 180px)' : 'calc(100vh - 150px)',
//   },
  
//   questionNumbersContainer: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: window.innerWidth <= 768 ? '3px' : '6px',
//     width: '100%',
//     alignItems: 'center',
//     flex: 1,
//     paddingRight: '5px',
//     minHeight: 'min-content',
//     overflowY: 'auto',
//     maxHeight: window.innerWidth <= 768 ? 'calc(100vh - 160px)' : 'calc(100vh - 160px)',
//     scrollbarWidth: '2px',
//     scrollbarColor: '#888 #f1f1f1',
//     paddingBottom: window.innerWidth <= 768 ? '5px' : '15px',
//   },
  
//   questionNumberCircle: {
//     width: window.innerWidth <= 768 ? '18px' : '30px',
//     height: window.innerWidth <= 768 ? '18px' : '30px',
//     borderRadius: '4px',
//     backgroundColor: '#208873ff',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: window.innerWidth <= 768 ? '8px' : '12px',
//     cursor: 'pointer',
//     transition: 'all 0.3s',
//     color: 'white',
//     fontWeight: 'bold',
//   },

//   activeQuestionCircle: {
//     backgroundColor: '#2196F3',
//     color: 'white',
//     transform: 'scale(1.05)',
//     boxShadow: '0 0 5px rgba(33, 150, 243, 0.4)',
//   },
  
//   answeredQuestionCircle: {
//     backgroundColor: '#000000',
//     color: 'white',
//   },
  
//   contentWrapper: {
//     flex: 1,
//     backgroundColor: '#fff',
//     borderRadius: '5px',
//     display: 'flex',
//     flexDirection: 'column',
//     border: '2px solid #000',
//     padding: window.innerWidth <= 768 ? '6px' : '15px',
//     gap: window.innerWidth <= 768 ? '3px' : '15px',
//     margin: '0px',
//     marginBottom: window.innerWidth <= 768 ? '0px' :'50px',
//     minHeight: window.innerWidth <= 768 ? 'calc(100vh - 180px)' : 'calc(100vh - 178px)',
//     overflow: 'visible',
//   },
  
//   questionContent: {
//     width: '100%',
//     display: 'flex',
//     alignItems: 'center',
//     height: 'auto',
//   },
  
//   questionText: {
//     fontSize: window.innerWidth <= 768 ? '12px' : '16px',
//     color: '#2c3e50',
//     lineHeight: window.innerWidth <= 768 ? '1.3' : '1.6',
//     margin: 0,
//     fontWeight: '500',
//   },

//   optionsArea: {
//     flex: 1,
//     display: 'flex',
//     flexDirection: 'column',
//     backgroundColor: '#fff',
//     gap: window.innerWidth <= 768 ? '2px' : '8px',
//     maxHeight: window.innerWidth <= 768 ? 'calc(100vh - 220px)' : 'calc(100vh - 150px)',
//     padding: window.innerWidth <= 768 ? '1px 0' : '5px 0',
//     marginTop: window.innerWidth <= 768 ? '2px' : '10px',
//   },
  
//   optionRow: {
//     display: 'flex',
//     alignItems: 'center',
//     padding: window.innerWidth <= 768 ? '4px 6px' : '8px',
//     borderRadius: '4px',
//     cursor: 'pointer',
//     transition: 'all 0.3s ease',
//     backgroundColor: 'white',
//     minHeight: window.innerWidth <= 768 ? '40px' : '55px',
//     border: '2px solid #000',
//     flexShrink: 0,
//     position: 'relative',
//   },
  
//   selectedOptionRow: {
//     backgroundColor: '#f8ec7cff',
//     border: '2px solid #ff9800',
//     boxShadow: '0 2px 8px rgba(255, 241, 118, 0.3)',
//   },
  
//   optionLeft: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '50px',
//     flexShrink: 0,
//   },
  
//   optionLetter: {
//     fontSize: '16px',
//     fontWeight: 'bold',
//     color: '#333',
//   },
  
//   optionRight: {
//     flex: 1,
//     padding: '0 10px',
//     overflow: 'hidden',
//   },
  
//   optionText: {
//     fontSize: window.innerWidth <= 768 ? '12px' : '15px',
//     color: '#333',
//     lineHeight: window.innerWidth <= 768 ? '1.3' : '1.5',
//     wordBreak: 'break-word',
//   },
  
//   noQuestions: {
//     textAlign: 'center',
//     padding: '40px',
//     backgroundColor: '#f5f5f5',
//     minHeight: '100vh',
//     maxHeight: '100vh',
//     overflow: 'auto',
//   },
  
//   bottomFixedNav: {
//     position: 'fixed',
//     bottom: '0',
//     left: '0',
//     right: '0',
//     backgroundColor: 'black',
//     color: 'white',
//     padding: window.innerWidth <= 768 ? '5px 15px' : '10px 30px',
//     height: window.innerWidth <= 768 ? '45px' : '60px',
//     minHeight: window.innerWidth <= 768 ? '45px' : '60px',
//     maxHeight: window.innerWidth <= 768 ? '45px' : '60px',
//     boxShadow: '0 -2px 10px rgba(0,0,0,0.2)',
//     zIndex: 1000,
//     display: 'flex',
//     alignItems: 'center',
//   },
  
//   bottomFixedNavContent: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px',
//     width: '100%',
//   },
  
//   backButtonFixed: {
//     backgroundColor: '#2f8878ff',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     padding: window.innerWidth <= 768 ? '6px 15px' : '8px 20px',
//     fontSize: window.innerWidth <= 768 ? '13px' : '14px',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//     height: window.innerWidth <= 768 ? '35px' : '40px',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
  
//   nextButtonFixed: {
//     backgroundColor: '#208873ff',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     padding: window.innerWidth <= 768 ? '6px 15px' : '8px 20px',
//     fontSize: window.innerWidth <= 768 ? '13px' : '14px',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//     height: window.innerWidth <= 768 ? '35px' : '40px',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
  
//   backButtonText: {
//     display: 'block',
//   },
  
//   nextButtonText: {
//     display: 'block',
//   },
// };

// export default UserTest;