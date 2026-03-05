import { initialQuestions } from './questions';

// Save data to storage - WEB VERSION
export const saveDataToStorage = async (data) => {
  try {
    // WEB-ONLY: Use localStorage
    localStorage.setItem('navttc_app_data', JSON.stringify(data));
    return { success: true };
  } catch (error) {
    console.error('Error saving data:', error);
    return { success: false, error: error.message };
  }
};

// Load data from storage - WEB VERSION
export const loadDataFromStorage = async () => {
  try {
    // WEB-ONLY: Use localStorage
    const storedData = localStorage.getItem('navttc_app_data');
    let data = storedData ? JSON.parse(storedData) : null;
    
    // Initialize with sample questions if no data exists
    if (!data || !data.questions) {
      data = {
        users: [],
        questions: initialQuestions,
        testResults: [],
        lastUpdated: new Date().toISOString()
      };
      // Save initial data
      localStorage.setItem('navttc_app_data', JSON.stringify(data));
    }
    
    return data;
  } catch (error) {
    console.error('Error loading data:', error);
    return {
      users: [],
      questions: initialQuestions,
      testResults: [],
      lastUpdated: new Date().toISOString()
    };
  }
};

// Get questions for a specific category
export const getQuestionsForCategory = (questions, category, language = 'english') => {
  const categoryQuestions = questions[category] || [];
  
  if (language === 'both') {
    return categoryQuestions;
  }
  
  // Filter by language or return questions with specified language
  return categoryQuestions.filter(q => q.language === language);
};

// Calculate test result
export const calculateTestResult = (questions, answers) => {
  let score = 0;
  const results = [];
  
  questions.forEach((question, index) => {
    const isCorrect = answers[index] === question.correctAnswer;
    if (isCorrect) {
      score++;
    }
    
    results.push({
      questionId: question.id,
      question: question.text,
      userAnswer: answers[index],
      correctAnswer: question.correctAnswer,
      isCorrect
    });
  });
  
  const percentage = (score / questions.length) * 100;
  const status = percentage >= 60 ? 'Passed' : 'Failed';
  
  return {
    score,
    total: questions.length,
    percentage,
    status,
    results
  };
};

// Get performance statistics
export const getPerformanceStats = (testResults) => {
  if (testResults.length === 0) {
    return {
      totalTests: 0,
      averageScore: 0,
      passRate: 0,
      bestScore: 0,
      worstScore: 0
    };
  }
  
  const totalTests = testResults.length;
  const totalScore = testResults.reduce((sum, result) => sum + result.score, 0);
  const passedTests = testResults.filter(result => result.status === 'Passed').length;
  const bestScore = Math.max(...testResults.map(result => result.percentage));
  const worstScore = Math.min(...testResults.map(result => result.percentage));
  
  return {
    totalTests,
    averageScore: totalScore / totalTests,
    passRate: (passedTests / totalTests) * 100,
    bestScore,
    worstScore
  };
};

// Get category-wise statistics
export const getCategoryStats = (testResults, questions) => {
  const categories = Object.keys(questions);
  const stats = {};
  
  categories.forEach(category => {
    const categoryTests = testResults.filter(result => result.category === category);
    const categoryQuestions = questions[category] || [];
    
    if (categoryTests.length > 0) {
      const totalScore = categoryTests.reduce((sum, result) => sum + result.score, 0);
      const totalPossible = categoryTests.reduce((sum, result) => sum + result.total, 0);
      const passedTests = categoryTests.filter(result => result.status === 'Passed').length;
      
      stats[category] = {
        totalTests: categoryTests.length,
        totalQuestions: categoryQuestions.length,
        averageScore: (totalScore / totalPossible) * 100,
        passRate: (passedTests / categoryTests.length) * 100,
        totalUsers: new Set(categoryTests.map(test => test.userId)).size
      };
    } else {
      stats[category] = {
        totalTests: 0,
        totalQuestions: categoryQuestions.length,
        averageScore: 0,
        passRate: 0,
        totalUsers: 0
      };
    }
  });
  
  return stats;
};

// Export questions data
export default initialQuestions;