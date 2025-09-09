import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import pages
import LandingPage from './pages/LandingPage';
import UploadPage from './pages/UploadPage';
import AnalysisPage from './pages/AnalysisPage';
import ChatPage from './pages/ChatPage';
import WhatIfPage from './pages/WhatIfPage';
import EducationLoanPage from './pages/EducationLoanPage';

// API Service
import { ApiService } from './services/apiService';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/analysis/:id?" element={<AnalysisPage />} />
          <Route path="/chat/:id?" element={<ChatPage />} />
          <Route path="/what-if/:id?" element={<WhatIfPage />} />
          <Route path="/education-loan" element={<EducationLoanPage />} />
          
          {/* Standalone HTML fallback routes */}
          <Route path="/standalone" element={<Navigate to="/standalone-html/index.html" />} />
          <Route path="/standalone/upload" element={<Navigate to="/standalone-html/upload.html" />} />
          <Route path="/standalone/analysis" element={<Navigate to="/standalone-html/analysis.html" />} />
          <Route path="/standalone/chat" element={<Navigate to="/standalone-html/chat.html" />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
