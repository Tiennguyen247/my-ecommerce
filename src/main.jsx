// ===========================
// MAIN.JSX
// This is the entry point of the React app.
// It mounts the React app into the <div id="root"> in index.html
// ===========================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Import global CSS styles
import './assets/css/global.css';

// Mount the app
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps catch bugs during development (no effect in production)
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
