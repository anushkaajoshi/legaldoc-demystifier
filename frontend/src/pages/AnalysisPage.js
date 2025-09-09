import React from 'react';
import { useParams } from 'react-router-dom';

const AnalysisPage = () => {
  const { id } = useParams();
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Document Analysis</h1>
        <p className="text-gray-600">Analysis ID: {id}</p>
        <p className="text-gray-600 mt-4">This page will show the detailed analysis results.</p>
        <div className="mt-8 p-6 bg-white rounded-lg shadow">
          <p className="text-gray-500">Analysis results will be displayed here once the backend integration is complete.</p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;
