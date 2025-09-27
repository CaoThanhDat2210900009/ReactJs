import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import CtdApp from './ctdApp';   // ✅ sửa lại tên file và component
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CtdApp />   {/* ✅ viết hoa chữ cái đầu */}
  </React.StrictMode>
);

reportWebVitals();
