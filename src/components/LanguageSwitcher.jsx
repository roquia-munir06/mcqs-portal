// src/components/LanguageSwitcher.jsx (Enhanced)
import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ur', name: 'اردو', flag: '🇵🇰' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' }
  ];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('preferredLanguage', lng);
    
    // Set HTML direction for RTL languages
    if (lng === 'ar' || lng === 'ur') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', lng);
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', lng);
    }
  };

  // Apply RTL on initial load
  React.useEffect(() => {
    const currentLang = i18n.language || 'en';
    if (currentLang === 'ar' || currentLang === 'ur') {
      document.documentElement.setAttribute('dir', 'rtl');
    }
  }, [i18n.language]);

  return (
    <div style={{ position: 'relative' }}>
      <select 
        value={i18n.language} 
        onChange={(e) => changeLanguage(e.target.value)}
        style={{
          padding: '10px 40px 10px 15px',
          borderRadius: '6px',
          border: '1px solid #d1d5db',
          backgroundColor: 'white',
          fontSize: '14px',
          cursor: 'pointer',
          appearance: 'none',
          minWidth: '140px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.borderColor = '#3b82f6'}
        onMouseLeave={(e) => e.target.style.borderColor = '#d1d5db'}
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
      <span style={{
        position: 'absolute',
        right: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none'
      }}>
        🔽
      </span>
    </div>
  );
};

export default LanguageSwitcher;