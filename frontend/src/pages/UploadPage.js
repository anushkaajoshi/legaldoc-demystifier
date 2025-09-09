import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ApiService } from '../services/apiService';

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handlePersonaSelect = (persona) => {
    setSelectedPersona(persona);
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedPersona) return;
    
    setIsUploading(true);
    try {
      // Try real API first, fallback to offline mode
      let result;
      try {
        result = await ApiService.uploadDocument(selectedFile, selectedPersona);
      } catch (error) {
        console.warn('API unavailable, using offline mode');
        result = await ApiService.uploadDocumentOffline(selectedFile, selectedPersona);
      }
      
      // Navigate to analysis page
      navigate(`/analysis/${result.id}`);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-700 shadow-lg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="h-9 w-9 mr-2 rounded-full bg-white flex items-center justify-center text-blue-700 font-extrabold">G</div>
                <span className="montserrat text-xl font-bold text-white">The Genovators · Legal Docs Demystifier</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-white hover:bg-blue-600/30 px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="montserrat text-4xl font-bold text-gray-900 mb-4">Upload Your Legal Document</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload a PDF or DOCX file to get AI-powered analysis, risk assessment, and plain language summaries.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* File Upload Area */}
          <div className="mb-8">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
              onClick={() => document.getElementById('file-input').click()}
            >
              <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <div className="text-xl font-semibold text-gray-700 mb-2">
                {selectedFile ? selectedFile.name : 'Drag and drop your document here'}
              </div>
              <div className="text-gray-500 mb-4">
                or click to browse files
              </div>
              <input 
                type="file" 
                id="file-input" 
                className="hidden" 
                accept=".pdf,.docx"
                onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
              />
              <div className="mt-4 text-sm text-gray-500">
                Supported formats: PDF, DOCX • Maximum size: 10MB
              </div>
            </div>
          </div>

          {/* Persona Selection */}
          {selectedFile && (
            <div className="mb-8">
              <h3 className="montserrat text-2xl font-semibold text-gray-900 mb-6">Choose Your Persona</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {['student', 'business', 'lawyer', 'senior'].map((persona) => (
                  <div 
                    key={persona}
                    className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                      selectedPersona === persona 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handlePersonaSelect(persona)}
                  >
                    <h4 className="montserrat text-lg font-semibold capitalize">{persona}</h4>
                    <p className="text-gray-600 text-sm mt-2">
                      {persona === 'student' && 'Simple explanations with educational context'}
                      {persona === 'business' && 'Practical business implications and impacts'}
                      {persona === 'lawyer' && 'Technical legal analysis with precedents'}
                      {persona === 'senior' && 'Clear, patient explanations with protection focus'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between">
            <Link 
              to="/"
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition duration-300"
            >
              Back to Home
            </Link>
            <button 
              onClick={handleUpload}
              disabled={!selectedFile || !selectedPersona || isUploading}
              className={`px-8 py-3 rounded-lg font-medium transition duration-300 ${
                selectedFile && selectedPersona && !isUploading
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-400 text-gray-300 cursor-not-allowed'
              }`}
            >
              {isUploading ? 'Analyzing...' : 'Analyze Document'}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .montserrat { font-family: 'Montserrat', sans-serif; }
      `}</style>
    </div>
  );
};

export default UploadPage;
