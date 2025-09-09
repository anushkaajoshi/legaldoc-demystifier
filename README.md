# Legal Docs Demystifier - Complete Integration

**Clarity. Confidence. Compliance.**

A comprehensive AI-powered legal document analysis platform that transforms complex legal documents into plain language summaries with risk assessment and interactive Q&A.

## 🌟 Features

- **Document Analysis**: Upload PDFs or DOCX files for instant AI-powered analysis
- **Risk Assessment**: Color-coded risk levels with detailed explanations
- **Key Clause Highlighting**: Automatic identification of important terms and obligations
- **Persona-Based Explanations**: Tailored explanations for students, business owners, lawyers, and seniors
- **Interactive AI Chat**: Context-aware Q&A about your documents
- **What-If Scenarios**: Modify document terms and see updated risk assessments
- **Multi-Language Support**: Document processing in multiple languages
- **Standalone HTML**: Full functionality preserved in standalone HTML files

## 🏗️ Project Structure

```
legal-docs-demystifier-complete/
├── frontend/                    # React.js frontend application
│   ├── src/
│   │   ├── pages/              # React page components
│   │   ├── services/           # API service integrations
│   │   └── components/         # Reusable React components
│   ├── standalone-html/        # Standalone HTML versions
│   │   ├── index.html         # Landing page
│   │   ├── upload.html        # Document upload
│   │   ├── analysis.html      # Analysis results
│   │   └── chat.html          # Interactive chat
│   └── public/                # Static assets
├── backend/                    # Express.js backend API
│   ├── routes/                # API route handlers
│   ├── services/              # Business logic services
│   └── data/                  # Data files and storage
├── shared/                    # Shared utilities and configurations
├── vercel.json                # Vercel deployment configuration
└── package.json               # Root package configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (>=18.0.0)
- npm (>=9.0.0)
- OpenAI API key (for real document analysis)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd legal-docs-demystifier-complete
```

2. Install dependencies for all modules:
```bash
npm run install:all
```

3. Set up environment variables:

Create a `.env` file in the `backend/` directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
```

### Development

Start both frontend and backend in development mode:
```bash
npm run start:dev
```

Or start them separately:
```bash
# Start backend only
npm run start:backend

# Start frontend only (in another terminal)
npm run start:frontend
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Standalone HTML: http://localhost:3000/standalone-html/

### Building for Production

Build the frontend for production:
```bash
npm run build
```

## 🌐 Deployment

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy to Vercel:
```bash
npm run deploy:vercel
```

3. Set environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`: Your OpenAI API key

### Manual Deployment

The project is configured for easy deployment to any cloud provider that supports Node.js:

- **Frontend**: Built as static files, can be deployed to any CDN
- **Backend**: Express.js API, compatible with most cloud platforms
- **Standalone HTML**: Can be served from any web server

## 🔧 Configuration

### API Integration

The frontend automatically detects API availability and falls back to offline/demo mode when the backend is unavailable. This ensures the application works in all environments.

### Standalone HTML

The standalone HTML files provide full functionality without requiring a build process:

- **index.html**: Complete landing page with all features
- **upload.html**: Document upload with persona selection
- **analysis.html**: Comprehensive analysis results display
- **chat.html**: Interactive AI chat interface

These files can be opened directly in a browser or served from any web server.

## 🧪 Testing

Run tests for the entire project:
```bash
npm test
```

## 📚 API Documentation

### Document Upload
```
POST /api/documents/upload
Content-Type: multipart/form-data

Body:
- document: File (PDF or DOCX)
- persona: string (student|business|lawyer|senior)
```

### Document Analysis
```
POST /api/analysis/analyze
Content-Type: application/json

Body:
{
  "documentId": "string",
  "persona": "string"
}
```

### Interactive Chat
```
POST /api/chat/:analysisId
Content-Type: application/json

Body:
{
  "message": "string",
  "conversationHistory": []
}
```

## 🎯 Usage Examples

### Basic Document Analysis
1. Navigate to `/upload`
2. Select a PDF or DOCX file
3. Choose your persona (student, business owner, lawyer, or senior)
4. Click "Analyze Document"
5. View results on the analysis page

### Interactive Chat
1. After document analysis, navigate to the chat page
2. Ask questions about your document
3. Get context-aware responses based on the document content

### What-If Scenarios
1. From the analysis page, access the What-If simulator
2. Modify contract terms or conditions
3. See updated risk assessments instantly

## 🔒 Privacy & Security

- Documents are processed securely and not stored permanently
- All API communications are encrypted
- Personal data is handled according to privacy best practices
- OpenAI API is used only for document analysis, not data storage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

**The Genovators Team**
- Frontend Development: React.js with Tailwind CSS
- Backend Development: Express.js with OpenAI integration
- AI Integration: OpenAI GPT models for document analysis
- Design: Modern, accessible UI/UX design

## 🙏 Acknowledgments

- OpenAI for providing powerful AI models
- Tailwind CSS for beautiful, responsive design
- React.js community for excellent documentation
- All beta testers and contributors

---

**Making legal documents accessible to everyone through AI-powered analysis and plain language summaries.**

For support or questions, please open an issue in this repository.
