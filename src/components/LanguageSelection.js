import {React,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './LanguageSelection.css';

// Import your flag images (assuming they're in assets folder)
import ukFlag from '../assets/uk-flag.png';
import pakFlag from '../assets/pakistan-flag.png';

function LanguageSelection() {
  const { setLanguage } = useLanguage();
  const navigate = useNavigate();
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [navigate]);
  const handleLanguageSelect = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    navigate('/login', { replace: true }); // ADD replace: true here
  };

  return (
    <div className="language-selection-container">
      <div className="language-selection-card">
        {/* Header matching your screenshot */}
        <div className="language-header">
          <h1 className="portal-title">HaiderConsultant Portal</h1>
          <p className="language-instruction">
            Select Your Language (اپنی زبان منتخب کریں)
          </p>
        </div>
        
        {/* Main language selection area */}
        <div className="language-main-section">
          <div className="language-options">
            <div 
              className="language-option"
              onClick={() => handleLanguageSelect('urdu')}
            >
              <div className="flag-container">
                <img src={pakFlag} alt="Pakistan Flag" className="flag-image" />
              </div>
              <div className="language-details">
                <div className="language-name-urdu">اردو</div>
                <div className="language-label">Urdu</div>
              </div>
            </div>
            
            <div className="divider">یا</div>
            
            <div 
              className="language-option"
              onClick={() => handleLanguageSelect('english')}
            >
              <div className="flag-container">
                <img src={ukFlag} alt="UK Flag" className="flag-image" />
              </div>
              <div className="language-details">
                <div className="language-name-english">English</div>
                <div className="language-label">انگریزی</div>
              </div>
            </div>
          </div>
        </div>
        </div>
    </div>
  );
}

export default LanguageSelection;