// services/questionService.js
import { ALL_CATEGORIES_DATA } from '../data/allCategories';
import { translateBatch, translateText } from '../utils/translationService';

class QuestionService {
  constructor() {
    this.englishQuestionsCache = {};
    this.loadCache();
  }
  
  loadCache() {
    try {
      const cached = localStorage.getItem('english_questions_cache');
      if (cached) {
        this.englishQuestionsCache = JSON.parse(cached);
      }
    } catch (e) {
      console.error('Failed to load questions cache:', e);
    }
  }
  
  saveCache() {
    try {
      localStorage.setItem('english_questions_cache', JSON.stringify(this.englishQuestionsCache));
    } catch (e) {
      console.error('Failed to save questions cache:', e);
    }
  }
  
  // Get questions based on language
  async getQuestions(categoryId, language = 'urdu') {
    const category = ALL_CATEGORIES_DATA[categoryId];
    
    if (!category) {
      return [];
    }
    
    if (language === 'english') {
      return await this.getEnglishQuestions(categoryId, category);
    }
    
    // Return Urdu questions as-is
    return category.questions.map(q => ({
      ...q,
      text: q.text,
      options: q.options,
      isTranslated: false
    }));
  }
  
  // Get or translate English questions
  async getEnglishQuestions(categoryId, category) {
    // Check cache first
    if (this.englishQuestionsCache[categoryId]) {
      return this.englishQuestionsCache[categoryId];
    }
    
    // Translate questions and options
    const translatedQuestions = await Promise.all(
      category.questions.map(async (question) => {
        const [translatedText, ...translatedOptions] = await translateBatch([
          question.text,
          ...question.options
        ], 'en');
        
        return {
          ...question,
          text: translatedText || question.text,
          options: translatedOptions.length === question.options.length 
            ? translatedOptions 
            : question.options,
          isTranslated: true
        };
      })
    );
    
    // Cache the results
    this.englishQuestionsCache[categoryId] = translatedQuestions;
    this.saveCache();
    
    return translatedQuestions;
  }
  
  // Pre-translate all categories (for offline use)
  async preTranslateAllCategories() {
    const categories = Object.keys(ALL_CATEGORIES_DATA);
    const progress = { total: categories.length, completed: 0 };
    
    for (const categoryId of categories) {
      try {
        await this.getEnglishQuestions(categoryId, ALL_CATEGORIES_DATA[categoryId]);
        progress.completed++;
        
        // Emit progress event if needed
        if (typeof this.onProgress === 'function') {
          this.onProgress(progress);
        }
      } catch (error) {
        console.error(`Failed to translate ${categoryId}:`, error);
      }
    }
    
    return this.englishQuestionsCache;
  }
  
  // Clear cache
  clearCache() {
    this.englishQuestionsCache = {};
    localStorage.removeItem('english_questions_cache');
  }
}

export default new QuestionService();