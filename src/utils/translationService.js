// utils/translationService.js
let translationCache = {};

// Simple dictionary for common terms
const DICTIONARY = {
  // Salesman terms
  'سیلز مین': 'Salesman',
  'کسٹمر': 'Customer',
  'پروڈکٹ': 'Product',
  'بیچنے': 'Selling',
  'خوش اخلاقی': 'Good Manners',
  'غصہ': 'Anger',
  'خاموشی': 'Silence',
  'بات کرتے': 'Talking',
  'مکمل سننا': 'Listening Completely',
  'دھمکا کر': 'By Threatening',
  'زبردستی': 'Forcing',
  
  // Common terms
  'کیا ہے': 'is',
  'کیا ہونی چاہیے': 'should be',
  'سب سے پہلے': 'First of all',
  'مؤثر طریقہ': 'Effective Method',
  'اگر': 'If',
  'تو': 'then',
  'کا مطلب': 'meaning',
  'ہے': 'is',
  'ہیں': 'are',
  'کیوں': 'Why',
  'کا نتیجہ': 'Result of',
  'پر': 'on',
};

// Google Translate API function
const translateWithGoogle = async (text, targetLang = 'en') => {
  try {
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ur&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
    );
    
    if (!response.ok) {
      throw new Error('Translation API failed');
    }
    
    const data = await response.json();
    return data[0][0][0];
  } catch (error) {
    console.error('Google Translate error:', error);
    return null;
  }
};

// MyMemory Translation API (free alternative)
const translateWithMyMemory = async (text, targetLang = 'en') => {
  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=ur|en`
    );
    
    if (!response.ok) {
      throw new Error('MyMemory API failed');
    }
    
    const data = await response.json();
    return data.responseData.translatedText;
  } catch (error) {
    console.error('MyMemory error:', error);
    return null;
  }
};

// Smart translation function with caching and fallbacks
export const translateText = async (text, targetLang = 'en') => {
  // Return original if not Urdu or already English
  if (!text || targetLang !== 'en') return text;
  
  // Check cache first
  const cacheKey = `ur_en_${text}`;
  if (translationCache[cacheKey]) {
    return translationCache[cacheKey];
  }
  
  // Try dictionary first for common terms
  let translated = text;
  Object.keys(DICTIONARY).forEach(urduTerm => {
    const regex = new RegExp(urduTerm, 'g');
    translated = translated.replace(regex, DICTIONARY[urduTerm]);
  });
  
  // If dictionary didn't change much, try API
  if (translated === text || translated.length < text.length * 0.3) {
    // Try Google Translate first
    let apiResult = await translateWithGoogle(text, targetLang);
    
    // Fallback to MyMemory if Google fails
    if (!apiResult) {
      apiResult = await translateWithMyMemory(text, targetLang);
    }
    
    if (apiResult && apiResult !== text) {
      translated = apiResult;
    }
  }
  
  // Cache the result
  translationCache[cacheKey] = translated;
  
  // Also save to localStorage for persistence
  try {
    const cachedTranslations = JSON.parse(localStorage.getItem('translation_cache') || '{}');
    cachedTranslations[cacheKey] = translated;
    localStorage.setItem('translation_cache', JSON.stringify(cachedTranslations));
  } catch (e) {
    console.error('Failed to cache translation:', e);
  }
  
  return translated;
};

// Batch translate multiple texts
export const translateBatch = async (texts, targetLang = 'en') => {
  const results = [];
  
  for (const text of texts) {
    const translated = await translateText(text, targetLang);
    results.push(translated);
  }
  
  return results;
};

// Load cache from localStorage on startup
export const loadTranslationCache = () => {
  try {
    const cached = localStorage.getItem('translation_cache');
    if (cached) {
      translationCache = JSON.parse(cached);
    }
  } catch (e) {
    console.error('Failed to load translation cache:', e);
  }
};