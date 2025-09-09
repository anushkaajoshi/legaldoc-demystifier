# Legal Docs Demystifier - Backend API

**Clarity. Confidence. Compliance.**

The backend API for Legal Docs Demystifier, providing AI-powered document analysis using OpenAI integration.

## 🌟 Features

- **Document Upload**: Secure file upload for PDF and DOCX files
- **AI Analysis**: Multi-provider AI integration (OpenAI + free alternatives)
- **Risk Assessment**: Automated risk level evaluation with pattern matching
- **Interactive Chat**: Context-aware Q&A about uploaded documents
- **Multi-format Support**: PDF, DOCX, and text document processing
- **Persona-based Analysis**: Tailored explanations for different user types
- **🆕 Education Loan Analyzer**: Compare with 6 major Indian banks
- **Enhanced NLP**: Sentiment analysis, keyword extraction, readability scoring
- **Multi-language Support**: Translation with multiple provider fallback
- **RESTful API**: Clean, well-documented API endpoints

## 🏗️ Architecture

### Core Components
- **Express.js Server**: Fast, minimalist web framework
- **Multi-AI Integration**: OpenAI + free alternatives (Hugging Face, MyMemory)
- **Enhanced NLP Engine**: Natural.js, sentiment analysis, readability scoring
- **Education Loan Engine**: 6 major Indian banks comparison with weighted scoring
- **File Processing**: PDF and DOCX text extraction with OCR support
- **Document Storage**: Secure temporary file handling
- **API Routes**: Organized endpoint structure with enhanced analysis

### Supported File Types
- **PDF**: Text extraction and analysis
- **DOCX**: Microsoft Word document processing
- **Text**: Plain text analysis

## 🚀 Getting Started

### Prerequisites
- Node.js (>=16.0.0)
- npm (>=8.0.0)
- OpenAI API key

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the backend directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
```

3. Start development server:
```bash
npm run dev
```

4. Start production server:
```bash
npm start
```

## 📁 Project Structure

```
backend/
├── routes/
│   ├── documents.js         # Document upload endpoints
│   ├── analysis.js          # Base analysis endpoints
│   ├── enhancedAnalysis.js  # 🆕 Enhanced AI + education loan endpoints
│   └── chat.js              # Chat endpoints
├── services/
│   ├── openaiService.js     # OpenAI integration
│   └── enhancedAiService.js # 🆕 Multi-provider AI and NLP engine
├── data/
│   └── bankData.json        # Education loan bank data
├── uploads/                 # Temporary file storage
├── server.js                # Main server file
└── package.json             # Dependencies and scripts
```

## 🔗 API Endpoints

### Document Upload
```http
POST /api/documents/upload
Content-Type: multipart/form-data

Body:
- document: File (PDF or DOCX, max 10MB)
- persona: string (student|business|lawyer|senior)

Response:
{
  "id": "doc_123",
  "fileName": "contract.pdf",
  "status": "uploaded"
}
```

### Document Analysis
```http
POST /api/analysis/analyze
Content-Type: application/json

Body:
{
  "documentId": "doc_123",
  "persona": "business"
}

Response:
{
  "id": "analysis_456",
  "summary": { ... },
  "riskAssessment": { ... },
  "keyClauses": [ ... ]
}
```

### Get Analysis
```http
GET /api/analysis/:id

Response:
{
  "id": "analysis_456",
  "fileName": "contract.pdf",
  "summary": {
    "title": "Contract Analysis",
    "overview": "...",
    "riskLevel": "medium",
    "keyFindings": [ ... ]
  },
  "riskAssessment": {
    "overall": "medium",
    "categories": [ ... ]
  },
  "keyClauses": [ ... ],
  "redFlags": [ ... ],
  "actionItems": [ ... ]
}
```

### Interactive Chat
```http
POST /api/chat/:analysisId
Content-Type: application/json

Body:
{
  "message": "What are the payment terms?",
  "conversationHistory": [ ... ]
}

Response:
{
  "response": "The payment terms specify...",
  "conversationHistory": [ ... ]
}
```

### 🆕 Enhanced Analysis (Education Loan)
```http
POST /api/enhanced/analyze-enhanced
Content-Type: application/json

Body:
{
  "documentId": "doc_123",
  "documentType": "education-loan", 
  "persona": "student",
  "analysisLevel": "comprehensive"
}

Response:
{
  "analysisId": "enhanced_456",
  "analysis": {
    "summary": "Comprehensive analysis...",
    "structure": { "wordCount": 2500, "moneyAmounts": [...] },
    "sentiment": { "level": "neutral", "score": 0.2 },
    "keywords": { "allKeywords": [...], "legalTerms": [...] },
    "risks": { "overall": "medium", "risks": {...} },
    "bankComparison": {
      "rankings": [
        {
          "rank": 1,
          "bankId": "pnb", 
          "bankName": "Punjab National Bank",
          "score": 92.5,
          "savings": "45000",
          "interestRate": "8.85% - 11.15%",
          "pros": ["Lowest processing fee", "Government backing"],
          "cons": ["Slower processing"]
        }
      ],
      "recommendation": {
        "topChoice": "Punjab National Bank",
        "reasoning": "Best overall value with potential ₹45,000 savings",
        "nextSteps": [...]
      }
    }
  },
  "metadata": {
    "processingTime": 3500,
    "analysisLevel": "comprehensive",
    "capabilities": {
      "localNLP": true,
      "bankComparison": true,
      "openaiIntegration": true
    }
  }
}
```

### Bank Comparison Data
```http
GET /api/education-loan/:bankName

Response:
{
  "bankName": "SBI",
  "interestRate": { "min": 9.15, "max": 11.15 },
  "loanAmount": { "abroad": { "max": 30000000 } },
  "processingFee": { "percentage": 0.5 },
  "specialFeatures": [...],
  "pros": [...],
  "cons": [...]
}
```

## 🤖 AI Integration

### OpenAI Configuration
The backend uses OpenAI's GPT models for:
- Document summarization
- Risk assessment
- Key clause identification
- Interactive Q&A
- Persona-based explanations

### Supported Personas
- **Student**: Simple, educational explanations
- **Business Owner**: Commercial implications focus
- **Legal Professional**: Technical legal analysis
- **Senior Citizen**: Clear, protective guidance

## 🔧 Environment Variables

Required and optional environment variables:

```env
# AI Service Configuration
OPENAI_API_KEY=your_openai_api_key_here              # Required for OpenAI features
HUGGINGFACE_API_KEY=your_huggingface_key             # Optional for enhanced sentiment
GOOGLE_TRANSLATE_API_KEY=your_google_translate_key   # Optional for translation

# Server Configuration
PORT=5000
NODE_ENV=development

# Enhanced Features
ENABLE_EDUCATION_LOANS=true                          # Enable education loan comparison
ENABLE_ENHANCED_NLP=true                             # Enable local NLP processing
ENABLE_MULTI_LANGUAGE=true                           # Enable translation features

# Optional: Database Configuration
DATABASE_URL=your_database_url_here

# Rate Limiting (Optional)
RATE_LIMIT_WINDOW_MS=900000                          # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100                          # Max requests per window
```

## 🔒 Security Features

- **File Validation**: Only PDF and DOCX files accepted
- **Size Limits**: 10MB maximum file size
- **Temporary Storage**: Files deleted after processing
- **Environment Variables**: Sensitive data secured
- **CORS Configuration**: Cross-origin request handling
- **Error Handling**: Comprehensive error responses

## 🌐 Deployment

### Vercel Serverless
The backend is configured for Vercel deployment:
```bash
vercel --prod
```

### Traditional Hosting
Deploy to any Node.js hosting service:
- Heroku
- AWS EC2
- Google Cloud Platform
- DigitalOcean

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 📊 Document Processing

### Text Extraction
- **PDF**: Uses pdf-parse library
- **DOCX**: Uses docx-parser library
- **Fallback**: Text-based analysis

### Analysis Pipeline
1. File upload and validation
2. Text extraction
3. Content preprocessing
4. OpenAI analysis
5. Result formatting
6. Response delivery

## 🧪 Testing

Run tests:
```bash
npm test
```

Test endpoints with curl:
```bash
# Health check
curl http://localhost:5000/

# Upload document
curl -X POST -F "document=@test.pdf" -F "persona=business" \
     http://localhost:5000/api/documents/upload
```

## 🔧 Development Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests
npm run lint       # Run ESLint
```

## 🚦 Error Handling

The API returns standardized error responses:
```json
{
  "error": "File too large. Maximum size is 10MB.",
  "code": "FILE_TOO_LARGE",
  "status": 400
}
```

## 🤝 Frontend Integration

This backend is designed to work with the Legal Docs Demystifier frontend:
- Repository: [Frontend Repository URL]
- CORS configured for frontend domain
- Consistent API response format

## 📄 License

MIT License - see LICENSE file for details.

## 👥 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 🐛 Known Issues

- Large documents may take time to process
- OpenAI rate limits may apply
- Temporary file cleanup relies on system restart

---

**Powering intelligent legal document analysis through AI.**
