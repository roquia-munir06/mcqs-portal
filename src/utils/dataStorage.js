// utils/dataStorage.js

const STORAGE_KEY = 'quiz_app_data';
 const DATA_VERSION = 'v2'; // change this every time you update users

// Initial data structure
const INITIAL_DATA = {
  users: [
     {
    id: 1,
    name: 'Ali Raza',
    email: 'ali@test.com',
    password: 'SecurePass1',
    role: 'user',
    testsTaken: [],
    lastActive: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Hamza Khan',
    email: 'hamza@test.com',
    password: 'SecurePass12',
    role: 'user',
    testsTaken: [],
    lastActive: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Ahmed Malik',
    email: 'ahmed@test.com',
    password: 'SecurePass123',
    role: 'user',
    testsTaken: [],
    lastActive: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    name: 'Usman Akhtar',
    email: 'usman@test.com',
    password: 'SecurePass1234',
    role: 'user',
    testsTaken: [],
    lastActive: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    name: 'Bilal Ahmed',
    email: 'bilal@test.com',
    password: 'SecurePass12345',
    role: 'user',
    testsTaken: [],
    lastActive: null,
    createdAt: new Date().toISOString()
  },
    {
      id: 6,
      name: 'Admin User',
      email: 'admin123@gmail.com',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString()
    }
  ],
  testResults: [],
  lastUpdated: new Date().toISOString()
};

class DataStorage {
  constructor() {
    this.initStorage();
  }

 
initStorage() {
  const savedVersion = localStorage.getItem('data_version');
  if (!localStorage.getItem(STORAGE_KEY) || savedVersion !== DATA_VERSION) {
    this.saveData(INITIAL_DATA);
    localStorage.setItem('data_version', DATA_VERSION);
  }
}

  getAllData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : INITIAL_DATA;
    } catch (error) {
      console.error('Error reading data:', error);
      return INITIAL_DATA;
    }
  }

  saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...data,
        lastUpdated: new Date().toISOString()
      }));
      return true;
    } catch (error) {
      console.error('Error saving data:', error);
      return false;
    }
  }

  getAllUsers() {
    const data = this.getAllData();
    return data.users || [];
  }

  getAllTestResults() {
    const data = this.getAllData();
    return data.testResults || [];
  }

  addTestResult(testResult) {
    const data = this.getAllData();
    
    // Add the test result
    data.testResults.push({
      ...testResult,
      id: Date.now(), // Unique ID
      submittedAt: new Date().toISOString()
    });

    // Update user's test history
    const userIndex = data.users.findIndex(u => u.id === testResult.userId);
    if (userIndex !== -1) {
      if (!data.users[userIndex].testsTaken) {
        data.users[userIndex].testsTaken = [];
      }
      data.users[userIndex].testsTaken.push({
        id: testResult.id,
        category: testResult.category,
        categoryName: testResult.categoryName,
        score: testResult.score,
        total: testResult.total,
        percentage: testResult.percentage,
        status: testResult.status,
        date: testResult.submittedAt
      });
      
      // Update last active time
      data.users[userIndex].lastActive = new Date().toISOString();
    }

    return this.saveData(data);
  }

  getUserByEmail(email) {
    const users = this.getAllUsers();
    return users.find(user => user.email === email);
  }

  getUserById(id) {
    const users = this.getAllUsers();
    return users.find(user => user.id === id);
  }

  updateUser(userId, updates) {
    const data = this.getAllData();
    const userIndex = data.users.findIndex(user => user.id === userId);
    
    if (userIndex !== -1) {
      data.users[userIndex] = {
        ...data.users[userIndex],
        ...updates,
        lastActive: new Date().toISOString()
      };
      return this.saveData(data);
    }
    return false;
  }

  resetData() {
    this.saveData(INITIAL_DATA);
    return true;
  }
}

// Create a singleton instance
const dataStorage = new DataStorage();
export default dataStorage;




// {
//   "name": "my-app",
//   "version": "0.1.0",
//   "private": true,
//   "homepage": "./",
//   "main": "electron/main.js",
//   "dependencies": {
//     "@testing-library/dom": "^10.4.1",
//     "@testing-library/jest-dom": "^6.9.1",
//     "@testing-library/react": "^16.3.1",
//     "@testing-library/user-event": "^13.5.0",
//     "google-translate-api-browser": "^5.0.0",
//     "react": "^19.2.3",
//     "react-dom": "^19.2.3",
//     "react-router-dom": "^6.30.3",
//     "react-scripts": "5.0.1",
//     "translate-google-api": "^1.0.4",
//     "web-vitals": "^2.1.4"
//   },
//   "scripts": {
//     "start": "react-scripts start",
//     "build": "react-scripts build",
//     "test": "react-scripts test",
//     "eject": "react-scripts eject",
//     "electron:dev": "concurrently \"cross-env BROWSER=none npm start\" \"wait-on http://localhost:3000 && electron .\"",
//     "electron:start": "electron .",
//     "electron:build": "npm run build && electron-builder",
//     "electron:package": "npm run build && electron-builder --dir",
//     "electron:dist": "npm run build && electron-builder"
//   },
//   "eslintConfig": {
//     "extends": [
//       "react-app",
//       "react-app/jest"
//     ]
//   },
//   "browserslist": {
//     "production": [
//       ">0.2%",
//       "not dead",
//       "not op_mini all"
//     ],
//     "development": [
//       "last 1 chrome version",
//       "last 1 firefox version",
//       "last 1 safari version"
//     ]
//   },
//   "devDependencies": {
//     "concurrently": "^8.2.2",
//     "cross-env": "^7.0.3",
//     "electron": "^39.2.7",
//     "electron-builder": "^26.0.12",
//     "electron-is-dev": "^3.0.1",
//     "wait-on": "^7.2.0"
//   },
//   "build": {
//     "appId": "com.myapp.testmanagement",
//     "productName": "Test Management System",
//     "directories": {
//       "output": "dist"
//     },
//     "files": [
//       "build/**/*",
//       "electron/**/*",
//       "node_modules/**/*",
//       "package.json"
//     ],
//     "win": {
//       "target": "nsis",
//       "icon": "public/favicon.ico"
//     },
//     "mac": {
//       "target": "dmg",
//       "icon": "public/favicon.ico"
//     },
//     "linux": {
//       "target": "AppImage",
//       "icon": "public/favicon.ico"
//     },
//     "nsis": {
//       "oneClick": false,
//       "allowToChangeInstallationDirectory": true,
//       "createDesktopShortcut": true,
//       "createStartMenuShortcut": true
//     }
//   }
// }
