# Legal Docs Demystifier - Frontend

**Clarity. Confidence. Compliance.**

The frontend application for Legal Docs Demystifier, featuring both a modern React.js interface and preserved standalone HTML files.

## 🌟 Features

- **React Application**: Modern single-page application with routing
- **Standalone HTML**: Complete functionality without build process
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **Document Upload**: Drag & drop interface for PDF/DOCX files
- **Persona Selection**: Tailored explanations for different user types
- **Real-time Analysis**: Integration with backend API
- **Offline Mode**: Fallback functionality when backend unavailable
- **🆕 Education Loan Analyzer**: Compare with 6 major Indian banks instantly!

## 🏗️ Architecture

### React Application (`src/`)
- **Pages**: Landing, Upload, Analysis, Chat, What-If scenarios
- **Components**: Reusable UI components
- **Services**: API integration with automatic fallback
- **Routing**: React Router for navigation

### Standalone HTML (`standalone-html/`)
- **index.html**: Landing page with full feature showcase
- **upload.html**: Document upload with persona selection
- **analysis.html**: Comprehensive analysis results
- **chat.html**: Interactive AI chat interface
- **education-loan.html**: 🆕 Education loan analyzer with bank comparison
- **js/education-loan-api.js**: API integration for loan analysis

## 🚀 Getting Started

### Prerequisites
- Node.js (>=18.0.0)
- npm (>=9.0.0)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

### Accessing Different Versions

- **React App**: http://localhost:3000/
- **Standalone HTML**: http://localhost:3000/standalone-html/

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── pages/             # React page components
│   ├── services/          # API service layer
│   ├── components/        # Reusable components
│   └── App.js             # Main React application
├── standalone-html/       # Original HTML files
│   ├── index.html         # Landing page
│   ├── upload.html        # Document upload
│   ├── analysis.html      # Analysis results
│   ├── chat.html          # Interactive chat
│   ├── education-loan.html # 🆕 Education loan analyzer
│   └── js/
│       └── education-loan-api.js # API integration
├── package.json           # Dependencies and scripts
└── tailwind.config.js     # Tailwind configuration
```

## 🎯 API Integration

The frontend automatically detects API availability:
- **Connected Mode**: Uses real backend API
- **Offline Mode**: Provides demo functionality

### Environment Variables

Create a `.env` file (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_MODE=development
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm run build
# Upload build/ folder to Vercel
```

### Static Hosting
The built files can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any CDN or web server

### Standalone HTML
The `standalone-html/` files can be:
- Opened directly in any browser
- Served from any web server
- Deployed independently

## 🃚 Education Loan Analyzer

### 🎯 Features
- **Smart Document Analysis**: Extract loan terms automatically
- **Bank Comparison**: Compare with 6 major Indian banks:
  - State Bank of India (SBI)
  - HDFC Bank  
  - ICICI Bank
  - Axis Bank
  - Punjab National Bank (PNB)
  - Kotak Mahindra Bank
- **Weighted Scoring**: Intelligent ranking based on 8 factors
- **Savings Calculator**: See potential savings over loan tenure
- **Personalized Recommendations**: Get specific next steps

### 📊 Scoring Algorithm
- **Interest Rate** (25% weight) - Lower is better
- **Loan Amount Limits** (20% weight) - Higher limits preferred  
- **Repayment Tenure** (15% weight) - Longer tenure = flexibility
- **Processing Fees** (10% weight) - Lower fees preferred
- **Processing Speed** (10% weight) - Faster approval preferred
- **Moratorium Period** (10% weight) - Longer grace period better
- **Collateral Requirements** (5% weight) - Lower requirements better
- **Special Features** (5% weight) - More features add value

### 🚀 Quick Start
1. Open `standalone-html/education-loan.html` in your browser
2. Upload your education loan document (PDF/DOCX)
3. Get instant analysis and bank comparison
4. Download detailed recommendations

## 🎨 Customization

### Styling
- Uses Tailwind CSS for styling
- Custom styles in `src/App.css`
- Responsive design for all screen sizes

### Components
- Modular React components
- Easy to customize and extend
- Consistent design patterns

### Persona System
The application supports 4 persona types:
- **Student**: Educational explanations
- **Business Owner**: Commercial focus
- **Legal Professional**: Technical analysis
- **Senior Citizen**: Clear, protective guidance

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Great experience on tablets
- **Desktop Enhanced**: Full features on desktop

## 🔧 Development Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

## 🤝 Backend Integration

This frontend is designed to work with the Legal Docs Demystifier backend:
- Repository: [Backend Repository URL]
- API Documentation: See backend README
- Auto-fallback when backend unavailable

## 📄 License

MIT License - see LICENSE file for details.

## 👥 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

**Making legal documents accessible through beautiful, intuitive interfaces.**
