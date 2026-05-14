// ============================================================
// index.js — Entry point of the React application
// ReactDOM.createRoot renders the App component into the HTML
// ============================================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);