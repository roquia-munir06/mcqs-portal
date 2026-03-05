// src/index.js (For React 19)
import React from 'react';
import { createRoot } from 'react-dom/client';  // Use createRoot from react-dom/client
import './i18n'; // Import i18n configuration
import App from './App';
import './index.css';

// Get the root element
const container = document.getElementById('root');

// Create a root
const root = createRoot(container);

// Render your app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);