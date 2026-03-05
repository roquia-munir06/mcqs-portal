// import React, { useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import '../components.css';

// const JOB_CATEGORIES = {
//   driver: 'Driver',
//   plumber: 'Plumber',
//   electrician: 'Electrician',
//   mason: 'Mason',
//   carpenter: 'Carpenter',
//   welder: 'Welder'
// };

// function AddQuestion({ questions, saveAppData, appData }) {
//   const { category: paramCategory } = useParams();
//   const navigate = useNavigate();
//   const currentCategory = paramCategory;
  
//   const [englishQuestion, setEnglishQuestion] = useState('');
//   const [urduQuestion, setUrduQuestion] = useState('');
//   const [englishOptions, setEnglishOptions] = useState(['', '', '', '']);
//   const [urduOptions, setUrduOptions] = useState(['', '', '', '']);
//   const [correctAnswer, setCorrectAnswer] = useState(0);
//   const [isTranslating, setIsTranslating] = useState(false);

//   const handleEnglishOptionChange = (index, value) => {
//     const newOptions = [...englishOptions];
//     newOptions[index] = value;
//     setEnglishOptions(newOptions);
//   };

//   const handleUrduOptionChange = (index, value) => {
//     const newOptions = [...urduOptions];
//     newOptions[index] = value;
//     setUrduOptions(newOptions);
//   };

//   const handleAutoTranslate = async () => {
//     if (!englishQuestion.trim() || englishOptions.some(opt => !opt.trim())) {
//       alert('Please fill English question and options first');
//       return;
//     }

//     setIsTranslating(true);
//     try {
//       const translateText = async (text) => {
//         try {
//           const response = await fetch(
//             `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ur`
//           );
//           const data = await response.json();
//           return data.responseData.translatedText || text;
//         } catch (error) {
//           console.error('Translation error:', error);
//           return text;
//         }
//       };

//       const translatedQuestion = await translateText(englishQuestion);
//       setUrduQuestion(translatedQuestion);

//       const translatedOptions = await Promise.all(
//         englishOptions.map(async (option) => {
//           if (option.trim()) {
//             return await translateText(option);
//           }
//           return '';
//         })
//       );
//       setUrduOptions(translatedOptions);
      
//       alert('Auto-translation completed!');
//     } catch (error) {
//       console.error('Translation error:', error);
//       alert('Translation failed. Please enter Urdu manually.');
//     } finally {
//       setIsTranslating(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (!englishQuestion.trim() || englishOptions.some(opt => !opt.trim())) {
//       alert('Please fill in all English fields');
//       return;
//     }

//     const finalUrduQuestion = urduQuestion.trim() || englishQuestion;
//     const finalUrduOptions = urduOptions.map((opt, index) => 
//       opt.trim() || englishOptions[index] || ''
//     );

//     const englishQuestionObj = {
//       id: Date.now(),
//       text: englishQuestion,
//       urduText: finalUrduQuestion,
//       options: englishOptions,
//       correctAnswer: correctAnswer,
//       category: currentCategory,
//       language: 'english'
//     };

//     const urduQuestionObj = {
//       id: Date.now() + 1,
//       text: finalUrduQuestion,
//       englishText: englishQuestion,
//       options: finalUrduOptions,
//       correctAnswer: correctAnswer,
//       category: currentCategory,
//       language: 'urdu'
//     };

//     const existingQuestions = questions[currentCategory] || [];
//     const updatedQuestions = {
//       ...questions,
//       [currentCategory]: [...existingQuestions, englishQuestionObj, urduQuestionObj]
//     };

//     const updatedData = {
//       ...appData,
//       questions: updatedQuestions
//     };
    
//     saveAppData(updatedData);
    
//     setEnglishQuestion('');
//     setUrduQuestion('');
//     setEnglishOptions(['', '', '', '']);
//     setUrduOptions(['', '', '', '']);
//     setCorrectAnswer(0);
    
//     alert('Question added successfully!');
//   };

//   return (
//     <div style={styles.container}>    
//       {/* MAIN CONTENT - SCROLLABLE */}
//       <div style={styles.mainContent}>
//         <div style={styles.formContainer}>
//           <p style={styles.description}>
//             Fill English version and click "Auto-translate to Urdu" OR fill Urdu manually
//           </p>
          
//           <form onSubmit={handleSubmit} style={styles.form}>
//             {/* English Section */}
//             <div style={styles.section}>
//               <div style={styles.sectionHeader}>
//                 <h3 style={styles.sectionTitle}>English Version (Required)</h3>
//                 <button 
//                   type="button" 
//                   style={{
//                     ...styles.translateButton,
//                     opacity: isTranslating ? 0.6 : 1
//                   }}
//                   onClick={handleAutoTranslate}
//                   disabled={isTranslating}
//                 >
//                   {isTranslating ? 'Translating...' : 'Auto-translate to Urdu'}
//                 </button>
//               </div>
              
//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Question Text (English) *</label>
//                 <textarea
//                   style={styles.textarea}
//                   value={englishQuestion}
//                   onChange={(e) => setEnglishQuestion(e.target.value)}
//                   placeholder="Enter the question in English..."
//                   rows="3"
//                   required
//                 />
//               </div>

//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Options (English) *</label>
//                 {englishOptions.map((option, index) => (
//                   <div key={index} style={styles.optionRow}>
//                     <input
//                       type="radio"
//                       style={styles.radio}
//                       name="correctAnswer"
//                       checked={correctAnswer === index}
//                       onChange={() => setCorrectAnswer(index)}
//                     />
//                     <input
//                       type="text"
//                       style={styles.optionInput}
//                       value={option}
//                       onChange={(e) => handleEnglishOptionChange(index, e.target.value)}
//                       placeholder={`Option ${index + 1} in English`}
//                       required
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Urdu Section */}
//             <div style={styles.section}>
//               <div style={styles.sectionHeader}>
//                 <h3 style={styles.sectionTitle}>
//                   Urdu Version (اردو) <span style={styles.hint}>- Optional</span>
//                 </h3>
//                 <button 
//                   type="button" 
//                   style={styles.clearButton}
//                   onClick={() => {
//                     setUrduQuestion('');
//                     setUrduOptions(['', '', '', '']);
//                   }}
//                 >
//                   Clear Urdu
//                 </button>
//               </div>
              
//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Question Text (اردو)</label>
//                 <textarea
//                   style={{
//                     ...styles.textarea,
//                     direction: 'rtl',
//                     textAlign: 'right',
//                   }}
//                   value={urduQuestion}
//                   onChange={(e) => setUrduQuestion(e.target.value)}
//                   placeholder="Will auto-translate from English OR enter manually..."
//                   rows="3"
//                 />
//               </div>

//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Options (اردو)</label>
//                 {urduOptions.map((option, index) => (
//                   <div key={index} style={styles.optionRow}>
//                     <input
//                       type="radio"
//                       style={styles.radio}
//                       name="correctAnswer"
//                       checked={correctAnswer === index}
//                       onChange={() => setCorrectAnswer(index)}
//                       readOnly
//                     />
//                     <input
//                       type="text"
//                       style={{
//                         ...styles.optionInput,
//                         direction: 'rtl',
//                         textAlign: 'right',
//                       }}
//                       value={option}
//                       onChange={(e) => handleUrduOptionChange(index, e.target.value)}
//                       placeholder={`Will auto-translate OR enter manually`}
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={styles.correctAnswer}>
//               <strong>Correct Answer:</strong> Option {correctAnswer + 1} (same for both languages)
//             </div>

//             <div style={styles.actions}>
//               <button type="submit" style={styles.submitButton}>
//                 Add Question
//               </button>
//               <button 
//                 type="button" 
//                 style={styles.englishOnlyButton}
//                 onClick={(e) => {
//                   if (!urduQuestion.trim()) {
//                     setUrduQuestion(englishQuestion);
//                     setUrduOptions([...englishOptions]);
//                   }
//                   handleSubmit(e);
//                 }}
//               >
//                 Add English Only
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ✅ SIMPLE, WORKING STYLES
// const styles = {
//   container: {
//     display: 'flex',
//     flexDirection: 'column',
//     height: '100vh',
//     backgroundColor: '#f8f9fa',
//   },
//   header: {
//     backgroundColor: 'white',
//     padding: '15px 20px',
//     boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//     position: 'sticky',
//     top: 0,
//     zIndex: 100,
//     flexShrink: 0,
//   },
//   headerInner: {
//     maxWidth: '1000px',
//     margin: '0 auto',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     flexWrap: 'wrap',
//     gap: '15px',
//   },
//   title: {
//     margin: 0,
//     color: '#2c3e50',
//     fontSize: '22px',
//   },
//   backButton: {
//     padding: '8px 20px',
//     backgroundColor: '#6c757d',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '15px',
//     cursor: 'pointer',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//   },
//   // ✅ MAIN CONTENT - THIS IS SCROLLABLE
//   mainContent: {
//     flex: 1,
//     overflowY: 'auto',
//     padding: '20px',
//   },
//   formContainer: {
//     maxWidth: '900px',
//     margin: '0 auto',
//     backgroundColor: 'white',
//     padding: '30px',
//     borderRadius: '10px',
//     boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//   },
//   description: {
//     textAlign: 'center',
//     color: '#6c757d',
//     marginBottom: '30px',
//     fontSize: '16px',
//   },
//   form: {
//     width: '100%',
//   },
//   section: {
//     marginBottom: '30px',
//     padding: '25px',
//     backgroundColor: '#f8f9fa',
//     borderRadius: '8px',
//     border: '1px solid #e9ecef',
//   },
//   sectionHeader: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '20px',
//     paddingBottom: '15px',
//     borderBottom: '2px solid #dee2e6',
//   },
//   sectionTitle: {
//     margin: 0,
//     color: '#2c3e50',
//     fontSize: '18px',
//   },
//   hint: {
//     fontSize: '14px',
//     color: '#6c757d',
//     fontWeight: 'normal',
//   },
//   formGroup: {
//     marginBottom: '20px',
//   },
//   label: {
//     display: 'block',
//     marginBottom: '8px',
//     fontWeight: '600',
//     color: '#495057',
//     fontSize: '15px',
//   },
//   textarea: {
//     width: '100%',
//     padding: '12px',
//     border: '1px solid #ced4da',
//     borderRadius: '6px',
//     fontSize: '15px',
//     resize: 'vertical',
//     minHeight: '100px',
//     fontFamily: 'inherit',
//     boxSizing: 'border-box',
//   },
//   optionRow: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px',
//     marginBottom: '12px',
//     padding: '10px',
//     backgroundColor: 'white',
//     borderRadius: '6px',
//     border: '1px solid #e9ecef',
//   },
//   radio: {
//     width: '20px',
//     height: '20px',
//     cursor: 'pointer',
//   },
//   optionInput: {
//     flex: 1,
//     padding: '10px',
//     border: '1px solid #ced4da',
//     borderRadius: '6px',
//     fontSize: '15px',
//     fontFamily: 'inherit',
//     boxSizing: 'border-box',
//   },
//   translateButton: {
//     padding: '8px 16px',
//     backgroundColor: '#17a2b8',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '14px',
//     cursor: 'pointer',
//   },
//   clearButton: {
//     padding: '8px 16px',
//     backgroundColor: '#6c757d',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '14px',
//     cursor: 'pointer',
//   },
//   correctAnswer: {
//     textAlign: 'center',
//     fontSize: '16px',
//     fontWeight: '600',
//     color: '#495057',
//     margin: '20px 0',
//     padding: '15px',
//     backgroundColor: '#e7f3ff',
//     borderRadius: '8px',
//   },
//   actions: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '20px',
//     marginTop: '30px',
//     paddingTop: '20px',
//     borderTop: '2px solid #e9ecef',
//   },
//   submitButton: {
//     padding: '12px 35px',
//     backgroundColor: '#28a745',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '16px',
//     fontWeight: '600',
//     cursor: 'pointer',
//   },
//   englishOnlyButton: {
//     padding: '12px 35px',
//     backgroundColor: '#17a2b8',
//     color: 'white',
//     border: 'none',
//     borderRadius: '6px',
//     fontSize: '16px',
//     fontWeight: '600',
//     cursor: 'pointer',
//   },
// };

// export default AddQuestion;





import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../components.css';

const JOB_CATEGORIES = {
  driver: 'Driver',
  plumber: 'Plumber',
  electrician: 'Electrician',
  mason: 'Mason',
  carpenter: 'Carpenter',
  welder: 'Welder'
};

function AddQuestion({ questions, saveAppData, appData, allCategoriesData, user }) {
  const { category: paramCategory } = useParams();
  const navigate = useNavigate();
  const currentCategory = paramCategory;
  
  const [englishQuestion, setEnglishQuestion] = useState('');
  const [urduQuestion, setUrduQuestion] = useState('');
  const [englishOptions, setEnglishOptions] = useState(['', '', '', '']);
  const [urduOptions, setUrduOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [isTranslating, setIsTranslating] = useState(false);

  // Get category name
  const getCategoryName = () => {
    if (allCategoriesData && allCategoriesData[currentCategory]) {
      return allCategoriesData[currentCategory].name || currentCategory;
    }
    return JOB_CATEGORIES[currentCategory] || currentCategory;
  };

  const handleEnglishOptionChange = (index, value) => {
    const newOptions = [...englishOptions];
    newOptions[index] = value;
    setEnglishOptions(newOptions);
  };

  const handleUrduOptionChange = (index, value) => {
    const newOptions = [...urduOptions];
    newOptions[index] = value;
    setUrduOptions(newOptions);
  };

  const handleAutoTranslate = async () => {
    if (!englishQuestion.trim() || englishOptions.some(opt => !opt.trim())) {
      alert('Please fill English question and options first');
      return;
    }

    setIsTranslating(true);
    try {
      const translateText = async (text) => {
        try {
          const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ur`
          );
          const data = await response.json();
          return data.responseData.translatedText || text;
        } catch (error) {
          console.error('Translation error:', error);
          return text;
        }
      };

      const translatedQuestion = await translateText(englishQuestion);
      setUrduQuestion(translatedQuestion);

      const translatedOptions = await Promise.all(
        englishOptions.map(async (option) => {
          if (option.trim()) {
            return await translateText(option);
          }
          return '';
        })
      );
      setUrduOptions(translatedOptions);
      
      alert('Auto-translation completed!');
    } catch (error) {
      console.error('Translation error:', error);
      alert('Translation failed. Please enter Urdu manually.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!englishQuestion.trim() || englishOptions.some(opt => !opt.trim())) {
      alert('Please fill in all English fields');
      return;
    }

    const finalUrduQuestion = urduQuestion.trim() || englishQuestion;
    const finalUrduOptions = urduOptions.map((opt, index) => 
      opt.trim() || englishOptions[index] || ''
    );

    const englishQuestionObj = {
      id: Date.now(),
      text: englishQuestion,
      urduText: finalUrduQuestion,
      options: englishOptions,
      correctAnswer: correctAnswer,
      category: currentCategory,
      language: 'english'
    };

    const urduQuestionObj = {
      id: Date.now() + 1,
      text: finalUrduQuestion,
      englishText: englishQuestion,
      options: finalUrduOptions,
      correctAnswer: correctAnswer,
      category: currentCategory,
      language: 'urdu'
    };

    const existingQuestions = questions[currentCategory] || [];
    const updatedQuestions = {
      ...questions,
      [currentCategory]: [...existingQuestions, englishQuestionObj, urduQuestionObj]
    };

    const updatedData = {
      ...appData,
      questions: updatedQuestions
    };
    
    saveAppData(updatedData);
    
    setEnglishQuestion('');
    setUrduQuestion('');
    setEnglishOptions(['', '', '', '']);
    setUrduOptions(['', '', '', '']);
    setCorrectAnswer(0);
    
    alert('Question added successfully!');
  };

  const handleBackToAdmin = () => {
    navigate('/admin');
  };

  return (
    <div style={styles.container}>    
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <h1 style={styles.title}>Add Question - {getCategoryName()}</h1>
          <button 
            style={styles.backButton}
            onClick={handleBackToAdmin}
          >
            ← Back to Admin
          </button>
        </div>
      </div>
      
      {/* MAIN CONTENT - SCROLLABLE */}
      <div style={styles.mainContent}>
        <div style={styles.formContainer}>
          <p style={styles.description}>
            Fill English version and click "Auto-translate to Urdu" OR fill Urdu manually
          </p>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* English Section */}
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>English Version (Required)</h3>
                <button 
                  type="button" 
                  style={{
                    ...styles.translateButton,
                    opacity: isTranslating ? 0.6 : 1
                  }}
                  onClick={handleAutoTranslate}
                  disabled={isTranslating}
                >
                  {isTranslating ? 'Translating...' : 'Auto-translate to Urdu'}
                </button>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Question Text (English) *</label>
                <textarea
                  style={styles.textarea}
                  value={englishQuestion}
                  onChange={(e) => setEnglishQuestion(e.target.value)}
                  placeholder="Enter the question in English..."
                  rows="3"
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Options (English) *</label>
                {englishOptions.map((option, index) => (
                  <div key={index} style={styles.optionRow}>
                    <input
                      type="radio"
                      style={styles.radio}
                      name="correctAnswer"
                      checked={correctAnswer === index}
                      onChange={() => setCorrectAnswer(index)}
                    />
                    <input
                      type="text"
                      style={styles.optionInput}
                      value={option}
                      onChange={(e) => handleEnglishOptionChange(index, e.target.value)}
                      placeholder={`Option ${index + 1} in English`}
                      required
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Urdu Section */}
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>
                  Urdu Version (اردو) <span style={styles.hint}>- Optional</span>
                </h3>
                <button 
                  type="button" 
                  style={styles.clearButton}
                  onClick={() => {
                    setUrduQuestion('');
                    setUrduOptions(['', '', '', '']);
                  }}
                >
                  Clear Urdu
                </button>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Question Text (اردو)</label>
                <textarea
                  style={{
                    ...styles.textarea,
                    direction: 'rtl',
                    textAlign: 'right',
                  }}
                  value={urduQuestion}
                  onChange={(e) => setUrduQuestion(e.target.value)}
                  placeholder="Will auto-translate from English OR enter manually..."
                  rows="3"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Options (اردو)</label>
                {urduOptions.map((option, index) => (
                  <div key={index} style={styles.optionRow}>
                    <input
                      type="radio"
                      style={styles.radio}
                      name="correctAnswer"
                      checked={correctAnswer === index}
                      onChange={() => setCorrectAnswer(index)}
                      readOnly
                    />
                    <input
                      type="text"
                      style={{
                        ...styles.optionInput,
                        direction: 'rtl',
                        textAlign: 'right',
                      }}
                      value={option}
                      onChange={(e) => handleUrduOptionChange(index, e.target.value)}
                      placeholder={`Will auto-translate OR enter manually`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.correctAnswer}>
              <strong>Correct Answer:</strong> Option {correctAnswer + 1} (same for both languages)
            </div>

            <div style={styles.actions}>
              <button type="submit" style={styles.submitButton}>
                Add Question
              </button>
              <button 
                type="button" 
                style={styles.englishOnlyButton}
                onClick={(e) => {
                  if (!urduQuestion.trim()) {
                    setUrduQuestion(englishQuestion);
                    setUrduOptions([...englishOptions]);
                  }
                  handleSubmit(e);
                }}
              >
                Add English Only
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// ✅ SIMPLE, WORKING STYLES
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: '15px 20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0,
  },
  headerInner: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '15px',
  },
  title: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '22px',
  },
  backButton: {
    padding: '8px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  // ✅ MAIN CONTENT - THIS IS SCROLLABLE
  mainContent: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
  },
  formContainer: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  description: {
    textAlign: 'center',
    color: '#6c757d',
    marginBottom: '30px',
    fontSize: '16px',
  },
  form: {
    width: '100%',
  },
  section: {
    marginBottom: '30px',
    padding: '25px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #dee2e6',
  },
  sectionTitle: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '18px',
  },
  hint: {
    fontSize: '14px',
    color: '#6c757d',
    fontWeight: 'normal',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#495057',
    fontSize: '15px',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '15px',
    resize: 'vertical',
    minHeight: '100px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  },
  optionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '12px',
    padding: '10px',
    backgroundColor: 'white',
    borderRadius: '6px',
    border: '1px solid #e9ecef',
  },
  radio: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  optionInput: {
    flex: 1,
    padding: '10px',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '15px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  },
  translateButton: {
    padding: '8px 16px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  correctAnswer: {
    textAlign: 'center',
    fontSize: '16px',
    fontWeight: '600',
    color: '#495057',
    margin: '20px 0',
    padding: '15px',
    backgroundColor: '#e7f3ff',
    borderRadius: '8px',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '2px solid #e9ecef',
  },
  submitButton: {
    padding: '12px 35px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  englishOnlyButton: {
    padding: '12px 35px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default AddQuestion;