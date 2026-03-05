// components/TranslationManager.jsx
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import questionService from '../services/questionService';
import { translateBatch } from '../utils/translationService';

function TranslationManager() {
  const { language, t } = useLanguage();
  const [isTranslating, setIsTranslating] = useState(false);
  const [progress, setProgress] = useState({ total: 0, completed: 0 });
  const [cacheInfo, setCacheInfo] = useState({ total: 0, size: 0 });
  
  // Load cache info
  useEffect(() => {
    updateCacheInfo();
  }, []);
  
  const updateCacheInfo = () => {
    try {
      const cache = JSON.parse(localStorage.getItem('english_questions_cache') || '{}');
      const total = Object.keys(cache).length;
      const size = JSON.stringify(cache).length;
      
      setCacheInfo({ total, size: Math.round(size / 1024) });
    } catch (e) {
      console.error('Failed to get cache info:', e);
    }
  };
  
  const handleTranslateAll = async () => {
    setIsTranslating(true);
    
    // Listen to progress
    questionService.onProgress = setProgress;
    
    try {
      await questionService.preTranslateAllCategories();
      alert('All categories translated successfully!');
      updateCacheInfo();
    } catch (error) {
      alert('Translation failed: ' + error.message);
    } finally {
      setIsTranslating(false);
      questionService.onProgress = null;
    }
  };
  
  const handleClearCache = () => {
    if (window.confirm('Are you sure you want to clear all translations?')) {
      questionService.clearCache();
      updateCacheInfo();
      alert('Translation cache cleared.');
    }
  };
  
  return (
    <div style={styles.container}>
      <h2>{language === 'english' ? 'Translation Manager' : 'ترجمہ مینیجر'}</h2>
      
      <div style={styles.statsCard}>
        <h3>{language === 'english' ? 'Cache Information' : 'کیش معلومات'}</h3>
        <p>{language === 'english' ? 'Categories translated:' : 'ترجمہ شدہ زمرے:'} {cacheInfo.total}</p>
        <p>{language === 'english' ? 'Cache size:' : 'کیش سائز:'} {cacheInfo.size} KB</p>
      </div>
      
      <div style={styles.actionsCard}>
        <button 
          onClick={handleTranslateAll}
          disabled={isTranslating}
          style={styles.translateButton}
        >
          {isTranslating 
            ? (language === 'english' ? 'Translating...' : 'ترجمہ ہو رہا ہے...')
            : (language === 'english' ? 'Translate All Categories' : 'تمام زمرے ترجمہ کریں')
          }
        </button>
        
        <button 
          onClick={handleClearCache}
          style={styles.clearButton}
        >
          {language === 'english' ? 'Clear Cache' : 'کیش صاف کریں'}
        </button>
      </div>
      
      {isTranslating && (
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div 
              style={{
                width: `${(progress.completed / progress.total) * 100}%`,
                height: '100%',
                backgroundColor: '#2f8878ff',
                transition: 'width 0.3s ease'
              }}
            />
          </div>
          <p style={styles.progressText}>
            {progress.completed} / {progress.total} categories
          </p>
        </div>
      )}
      
      <div style={styles.infoCard}>
        <h4>{language === 'english' ? 'How it works:' : 'کیسے کام کرتا ہے:'}</h4>
        <ul style={styles.infoList}>
          <li>{language === 'english' 
            ? 'Translations are cached locally for offline use' 
            : 'تراجم مقامی طور پر محفوظ کیے جاتے ہیں تاکہ آف لائن استعمال ہو سکیں'}</li>
          <li>{language === 'english' 
            ? 'First-time translation requires internet connection' 
            : 'پہلی بار ترجمہ کے لیے انٹرنیٹ کنکشن درکار ہوتا ہے'}</li>
          <li>{language === 'english' 
            ? 'After translation, questions can be viewed offline' 
            : 'ترجمہ کے بعد سوالات آف لائن دیکھے جا سکتے ہیں'}</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  statsCard: {
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  },
  actionsCard: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px'
  },
  translateButton: {
    padding: '12px 24px',
    backgroundColor: '#2f8878ff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    flex: 1
  },
  clearButton: {
    padding: '12px 24px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  progressContainer: {
    marginBottom: '20px'
  },
  progressBar: {
    height: '10px',
    backgroundColor: '#e0e0e0',
    borderRadius: '5px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  progressText: {
    textAlign: 'center',
    color: '#666'
  },
  infoCard: {
    backgroundColor: '#e8f4f1',
    padding: '20px',
    borderRadius: '10px'
  },
  infoList: {
    paddingLeft: '20px',
    lineHeight: '1.6'
  }
};

export default TranslationManager;