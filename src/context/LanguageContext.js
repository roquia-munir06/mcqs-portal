import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  // Check localStorage for saved language, default to 'english'
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('app-language');
    return savedLanguage || 'english';
  });

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem('app-language', language);
  }, [language]);

  // Determine if RTL is needed
  const isRTL = language === 'urdu';

  // Add RTL class to body when language is Urdu
  useEffect(() => {
    if (isRTL) {
      document.body.classList.add('rtl');
      document.body.style.direction = 'rtl';
      document.body.style.textAlign = 'right';
    } else {
      document.body.classList.remove('rtl');
      document.body.style.direction = 'ltr';
      document.body.style.textAlign = 'left';
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('rtl');
      document.body.style.direction = '';
      document.body.style.textAlign = '';
    };
  }, [isRTL]);

  // Language translations (add the missing ones)
  const translations = {
    english: {
      // Login/Signup
      login: 'Login',
      signup: 'Signup',
      email: 'Email',
      password: 'Password',
      name: 'Name',
      confirmPassword: 'Confirm Password',
      loginButton: 'Login',
      signupButton: 'Signup',
      noAccount: "Don't have an account? Sign up",
      haveAccount: 'Already have an account? Login',
      
      // Signup specific
      selectRole: 'Select Role',
      user: 'User',
      admin: 'Admin',
      createAccount: 'Create Account',
      
      // Dashboard
      welcome: 'Welcome',
      selectTest: 'Select your test',
      questions: 'Questions',
      startTest: 'Start Test',
      logout: 'Logout',
      
      // Admin
      adminPanel: 'Admin Panel',
      userManagement: 'User Management',
      viewPerformance: 'View Performance',
      uploadMCQs: 'Upload MCQs',
      
      // Test
      remainingTime: 'Remaining Time',
      question: 'Question',
      section: 'Section',
      completeSection: 'Complete Section',
      testCandidate: 'Test Candidate',
      previousQuestion: 'Previous Question',
      nextQuestion: 'Next Question',
      submitTest: 'Submit Test',
      answersSelected: 'Answers Selected',
      
      // Results
      congratulations: 'Congratulations',
      yourResult: 'Your Result',
      correctAnswers: 'Correct Answers',
      percentage: 'Percentage',
      status: 'Status',
      backToDashboard: 'Back to Dashboard',
      
      // Common
      all: 'All',
      search: 'Search',
      delete: 'Delete',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      loading: 'Loading...',
      edit: 'Edit',
      update: 'Update'
    },
    
    urdu: {
      // Login/Signup
      login: 'لاگ ان',
      signup: 'سائن اپ',
      email: 'ای میل',
      password: 'پاس ورڈ',
      name: 'نام',
      confirmPassword: 'پاس ورڈ کی تصدیق کریں',
      loginButton: 'لاگ ان',
      signupButton: 'سائن اپ',
      noAccount: 'اکاؤنٹ نہیں ہے؟ سائن اپ کریں',
      haveAccount: 'پہلے سے ہی ایک اکاؤنٹ ہے؟ لاگ ان',
      
      // Signup specific
      selectRole: 'رول منتخب کریں',
      user: 'صارف',
      admin: 'ایڈمن',
      createAccount: 'اکاؤنٹ بنائیں',
      
      // Dashboard
      welcome: 'خوش آمدید',
      selectTest: 'اپنے ٹیسٹ کو منتخب کریں',
      questions: 'سوالات',
      startTest: 'ٹیسٹ شروع کریں',
      logout: 'لاگ آؤٹ',
      
      // Admin
      adminPanel: 'ایڈمن پینل',
      userManagement: 'صارف مینجمنٹ',
      viewPerformance: 'کارکردگی دیکھیں',
      uploadMCQs: 'MCQs اپ لوڈ کریں',
      
      // Test
      remainingTime: 'باقی وقت',
      question: 'سوال',
      section: 'سیکشن',
      completeSection: 'سیکشن مکمل کریں',
      testCandidate: 'ٹیسٹ امیدوار',
      previousQuestion: 'پچھلا سوال',
      nextQuestion: 'اگلا سوال',
      submitTest: 'ٹیسٹ جمع کروائیں',
      answersSelected: 'جوابات منتخب',
      
      // Results
      congratulations: 'مبارک ہو',
      yourResult: 'آپ کا نتیجہ',
      correctAnswers: 'صحیح جوابات',
      percentage: 'فیصد',
      status: 'حالت',
      backToDashboard: 'ڈیش بورڈ پر واپس جائیں',
      
      // Common
      all: 'سب',
      search: 'تلاش',
      delete: 'حذف کریں',
      cancel: 'منسوخ کریں',
      confirm: 'تصدیق کریں',
      save: 'محفوظ کریں',
      loading: 'لوڈ ہو رہا ہے...',
      edit: 'ترمیم',
      update: 'اپ ڈیٹ'
    }
  };

  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'english' ? 'urdu' : 'english');
  };

  const setLanguageTo = (lang) => {
    if (['english', 'urdu'].includes(lang)) {
      setLanguage(lang);
    }
  };

  const value = {
    language,
    setLanguage: setLanguageTo,
    toggleLanguage,
    t,
    isRTL  // Export isRTL for components that need it
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};