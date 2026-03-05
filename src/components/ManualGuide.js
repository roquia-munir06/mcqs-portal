import React, { useRef, useEffect } from 'react';
import '../components.css';
import ManualGuideImage from '../assets/ManualGuide.jpeg';

// Import React Icons
import { 
  FaBan, 
  FaExclamationTriangle, 
  FaArrowUp, 
  FaHandPointRight,
  FaTintSlash,
  FaFire,
  FaLayerGroup,
  FaHandHoldingHeart,
  FaCubes,
  FaArrowCircleUp,
  FaCut,
  FaDolly,
  FaDollyFlatbed,
  FaRecycle,
  FaBox,
  FaIndustry,
  FaStore,
  FaThermometerHalf,
  FaHome,
  FaPallet,
  FaWeightHanging,
  FaWater,
  FaSun,
  FaWarehouse,
  FaAnchor,
  FaTimes
} from 'react-icons/fa';

function ManualGuide({ onClose, onStartTest, language }) {
  const isRTL = language === 'urdu';
  const modalRef = useRef(null);
  
  // Separate handlers for different actions
  const handleCloseModal = () => {
    // Just close the modal, return to dashboard
    if (typeof onClose === 'function') {
      onClose();
    }
  };
  
  const handleStartTest = () => {
    // Close modal AND start the test
    if (typeof onStartTest === 'function') {
      onStartTest();
    } else if (typeof onClose === 'function') {
      // Fallback: if onStartTest not provided, just close
      onClose();
    }
  };
  
  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        handleCloseModal(); // Just close, don't start test
      }
    };

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Cleanup
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);
  
  const packagingSigns = [
    // Row 1
    { 
      english: "DO NOT STACK", 
      urdu: "اوپر نیچے نہ رکھیں (تہہ نہ لگائیں)",
      icon: <FaBan className="sign-icon" />
    },
    { 
      english: "FRAGILE", 
      urdu: "نازک سامان (ٹوٹنے والی چیز)",
      icon: <FaExclamationTriangle className="sign-icon" />
    },
    { 
      english: "THIS WAY UP", 
      urdu: "یہ رخ اوپر رکھیں",
      icon: <FaArrowUp className="sign-icon" />
    },
    { 
      english: "CLAMP HERE", 
      urdu: "یہاں سے شکنجے سے پکڑیں",
      icon: <FaHandPointRight className="sign-icon" />
    },
    { 
      english: "KEEP DRY", 
      urdu: "خشک رکھیں (نمی سے بچائیں)",
      icon: <FaTintSlash className="sign-icon" />
    },
    { 
      english: "FLAMMABLE", 
      urdu: "آتش گیر مادہ (آگ پکڑنے والی چیز)",
      icon: <FaFire className="sign-icon" />
    },
    { 
      english: "STACKING LIMITATION", 
      urdu: "اوپر نیچے رکھنے کی حد",
      icon: <FaLayerGroup className="sign-icon" />
    },
    
    // Row 2
    { 
      english: "HANDLE WITH CARE", 
      urdu: "احتیاط سے سنبھالیں",
      icon: <FaHandHoldingHeart className="sign-icon" />
    },
    { 
      english: "MAX STACK", 
      urdu: "زیادہ سے زیادہ تعداد (اوپر نیچے رکھنے کی حد)",
      icon: <FaCubes className="sign-icon" />
    },
    { 
      english: "THIS SIDE UP", 
      urdu: "یہ رخ اوپر رکھیں",
      icon: <FaArrowCircleUp className="sign-icon" />
    },
    { 
      english: "DO NOT USE CUTTER", 
      urdu: "کٹر یا چھری کا استعمال نہ کریں",
      icon: <FaBan className="sign-icon" style={{ color: '#e74c3c' }} />
    },
    { 
      english: "USE CUTTER", 
      urdu: "کٹر استعمال کریں",
      icon: <FaCut className="sign-icon" />
    },
    { 
      english: "USE THE TROLLEY", 
      urdu: "ٹرالی کا استعمال کریں",
      icon: <FaDolly className="sign-icon" />
    },
    { 
      english: "DO NOT USE TROLLEY", 
      urdu: "ٹرالی استعمال نہ کریں",
      icon: <FaDollyFlatbed className="sign-icon" style={{ color: '#e74c3c' }} />
    },
    
    // Row 3 - Plastic Types
    { 
      english: "PET", 
      urdu: "پی ای ٹی پلاسٹک",
      icon: <FaRecycle className="sign-icon" style={{ color: '#3498db' }} />
    },
    { 
      english: "HDPE", 
      urdu: "ایچ ڈی پی ای پلاسٹک",
      icon: <FaBox className="sign-icon" style={{ color: '#2ecc71' }} />
    },
    { 
      english: "PVC", 
      urdu: "پی وی سی پلاسٹک",
      icon: <FaIndustry className="sign-icon" style={{ color: '#9b59b6' }} />
    },
    { 
      english: "LDPE", 
      urdu: "ایل ڈی پی ای پلاسٹک",
      icon: <FaStore className="sign-icon" style={{ color: '#e67e22' }} />
    },
    { 
      english: "PP", 
      urdu: "پی پی پلاسٹک",
      icon: <FaThermometerHalf className="sign-icon" style={{ color: '#1abc9c' }} />
    },
    { 
      english: "PS", 
      urdu: "پی ایس پلاسٹک",
      icon: <FaHome className="sign-icon" style={{ color: '#34495e' }} />
    },
    { 
      english: "OTHER", 
      urdu: "دیگر اقسام",
      icon: <FaRecycle className="sign-icon" style={{ color: '#95a5a6' }} />
    },
    
    // Row 4
    { 
      english: "CENTER OF GRAVITY", 
      urdu: "توازن کا مرکز (جہاں سے بوجھ برابر ہو)",
      icon: <FaWeightHanging className="sign-icon" />
    },
    { 
      english: "RECYCLED PACKAGE", 
      urdu: "ری سائیکل شدہ پیکنگ (دوبارہ استعمال کے قابل)",
      icon: <FaRecycle className="sign-icon" style={{ color: '#27ae60' }} />
    },
    { 
      english: "KEEP FROM WATER", 
      urdu: "پانی سے دور رکھیں",
      icon: <FaWater className="sign-icon" style={{ color: '#2980b9' }} />
    },
    { 
      english: "PROTECT FROM HEAT", 
      urdu: "گرمی سے بچائیں",
      icon: <FaSun className="sign-icon" style={{ color: '#e74c3c' }} />
    },
    { 
      english: "STORE IN INDOOR", 
      urdu: "اندرون خانہ رکھیں",
      icon: <FaWarehouse className="sign-icon" />
    },
    { 
      english: "SLING HERE", 
      urdu: "یہاں سے رسے سے باندھیں",
      icon: <FaAnchor className="sign-icon" />
    },
    { 
      english: "USE PALLET", 
      urdu: "پلیٹ استعمال کریں",
      icon: <FaPallet className="sign-icon" />
    },
  ];

  return (
    <div className="manual-guide-modal-overlay">
      <div className="manual-guide-modal-container" ref={modalRef} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        
        {/* Close button at top right
        <button className="modal-close-button" onClick={handleCloseModal}>
          <FaTimes className="close-icon" />
        </button> */}
        
        <div className="manual-guide-header">
          <h2>{language === 'english' ? 'Packaging & Safety Signs Guide' : 'پیکنگ اور حفاظتی نشانات کی رہنمائی'}</h2>
          {/* <p className="guide-subtitle">
            {language === 'english' 
              ? 'Study these signs before starting the test. These are important for parking and packaging workers.'
              : 'ٹیسٹ شروع کرنے سے پہلے ان نشانات کا مطالعہ کریں۔ یہ پارکنگ اور پیکنگ ورکرز کے لیے اہم ہیں۔'}
          </p> */}
        </div>

        {/* Two-column layout with scrollable content */}
        <div className="manual-guide-content-wrapper">
          <div className="manual-guide-content">
            {/* Left side - Signs Grid */}
            <div className="signs-section">
              <div className="signs-grid">
                {packagingSigns.map((sign, index) => (
                  <div key={index} className="sign-card">
                    <div className="sign-icon-container">
                      {sign.icon}
                    </div>
                    <div className="sign-content">
                      <h4 className="sign-english">{sign.english}</h4>
                      <p className="sign-urdu">{sign.urdu}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Image */}
            <div className="image-section">
              <div className="guide-image-container">
                <img 
                  src={ManualGuideImage}
                  alt={language === 'english' ? 'Packaging Signs Visual Guide' : 'پیکنگ نشانات بصری رہنمائی'} 
                  className="guide-image"
                />
                <div className="image-caption">
                  {language === 'english' 
                    ? 'Visual reference for common packaging and safety signs'
                    : 'عام پیکنگ اور حفاظتی نشانات کا بصری حوالہ'}
                </div>
              </div>
            </div>
          </div>
        </div>

       {/* Fixed footer that stays at bottom */}
<div className="manual-guide-footer">
  <button className="btn-start-test" onClick={handleStartTest}>
    {language === 'english' ? 'Start Test' : 'ٹیسٹ شروع کریں'}
  </button>
</div>
      </div>
    </div>
  );
}

export default ManualGuide;