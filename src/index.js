import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // ← теперь этот файл существует
import App from './App';
import reportWebVitals from './reportWebVitals';  // ← теперь этот файл существует

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();