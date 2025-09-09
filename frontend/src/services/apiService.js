const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:5000/api';

class ApiService {
  static async uploadDocument(file, persona) {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('persona', persona);

    const response = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload document');
    }

    return response.json();
  }

  static async analyzeDocument(documentId, persona) {
    const response = await fetch(`${API_BASE_URL}/analysis/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ documentId, persona }),
    });

    if (!response.ok) {
      throw new Error('Failed to analyze document');
    }

    return response.json();
  }

  static async getAnalysis(analysisId) {
    const response = await fetch(`${API_BASE_URL}/analysis/${analysisId}`);
    
    if (!response.ok) {
      throw new Error('Failed to get analysis');
    }

    return response.json();
  }

  static async chatWithDocument(analysisId, message, conversationHistory = []) {
    const response = await fetch(`${API_BASE_URL}/chat/${analysisId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        message, 
        conversationHistory 
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to chat with document');
    }

    return response.json();
  }

  static async translateDocument(analysisId, targetLanguage) {
    const response = await fetch(`${API_BASE_URL}/analysis/${analysisId}/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetLanguage }),
    });

    if (!response.ok) {
      throw new Error('Failed to translate document');
    }

    return response.json();
  }

  static async runWhatIfScenario(analysisId, modifications) {
    const response = await fetch(`${API_BASE_URL}/analysis/${analysisId}/what-if`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ modifications }),
    });

    if (!response.ok) {
      throw new Error('Failed to run what-if scenario');
    }

    return response.json();
  }

  static async getEducationLoanInfo(bankName) {
    const response = await fetch(`${API_BASE_URL}/education-loan/${bankName}`);
    
    if (!response.ok) {
      throw new Error('Failed to get education loan info');
    }

    return response.json();
  }

  // Fallback methods for offline/demo mode
  static async uploadDocumentOffline(file, persona) {
    // Simulate file processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis = {
      id: 'offline_' + Date.now(),
      fileName: file.name,
      fileSize: file.size,
      persona: persona,
      uploadDate: new Date().toISOString(),
      summary: {
        title: `Document Analysis: ${file.name}`,
        overview: 'This is a mock analysis for demonstration purposes.',
        riskLevel: 'medium',
        keyFindings: ['Demo analysis available', 'Real analysis requires backend connection']
      },
      riskAssessment: {
        overall: 'medium',
        categories: [
          { name: 'Demo Risk', level: 'medium', score: 5, details: 'This is demonstration data' }
        ]
      },
      keyClauses: [
        {
          title: 'Demo Clause',
          text: 'This is demonstration content',
          importance: 'high',
          type: 'demo',
          explanation: 'Real analysis available with backend connection'
        }
      ]
    };

    return mockAnalysis;
  }
}

export { ApiService };
