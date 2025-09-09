# GitHub Setup Instructions

## 🌐 Step 1: Create GitHub Repositories

### Frontend Repository
1. Go to GitHub.com → Click "+" → "New repository"
2. Name: `legal-docs-demystifier-frontend`
3. Description: `Frontend for Legal Docs Demystifier - React.js with standalone HTML files`
4. Public repository
5. Do NOT initialize with README
6. Click "Create repository"

### Backend Repository  
1. Go to GitHub.com → Click "+" → "New repository"
2. Name: `legal-docs-demystifier-backend`
3. Description: `Backend API for Legal Docs Demystifier - Express.js with OpenAI integration`
4. Public repository
5. Do NOT initialize with README
6. Click "Create repository"

## 💻 Step 2: Upload Frontend

Open PowerShell in the **frontend** directory:

```powershell
cd "C:\Users\sachi\Desktop\legal-docs-demystifier-complete\frontend"
git init
git add .
git commit -m "Initial commit: Legal Docs Demystifier Frontend with React and standalone HTML"

# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/legal-docs-demystifier-frontend.git
git branch -M main
git push -u origin main
```

## 🔧 Step 3: Upload Backend

Open PowerShell in the **backend** directory:

```powershell
cd "C:\Users\sachi\Desktop\legal-docs-demystifier-complete\backend"
git init
git add .
git commit -m "Initial commit: Legal Docs Demystifier Backend API with OpenAI integration"

# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/legal-docs-demystifier-backend.git
git branch -M main
git push -u origin main
```

## ✅ Step 4: Verify Upload

After running the commands, check:
1. Frontend Repository: `https://github.com/YOUR_USERNAME/legal-docs-demystifier-frontend`
2. Backend Repository: `https://github.com/YOUR_USERNAME/legal-docs-demystifier-backend`

Both repositories should show:
- ✅ All your code files
- ✅ README with documentation
- ✅ .gitignore files
- ✅ Package.json files

## 🚀 Optional: Upload Complete Project

If you also want to upload the complete integrated project:

```powershell
cd "C:\Users\sachi\Desktop\legal-docs-demystifier-complete"

# Create repository on GitHub: legal-docs-demystifier-complete
git add .
git commit -m "Complete integrated Legal Docs Demystifier project"

# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/legal-docs-demystifier-complete.git
git branch -M main
git push -u origin main
```

## 🔗 Repository Links

After setup, your repositories will be:
- **Frontend**: `https://github.com/YOUR_USERNAME/legal-docs-demystifier-frontend`
- **Backend**: `https://github.com/YOUR_USERNAME/legal-docs-demystifier-backend`
- **Complete**: `https://github.com/YOUR_USERNAME/legal-docs-demystifier-complete`

## 📝 Important Notes

1. **Replace YOUR_USERNAME** with your actual GitHub username
2. **Make sure repositories are created on GitHub first** before pushing
3. **Both repositories are ready for Vercel deployment**
4. **Standalone HTML files are preserved in frontend/standalone-html/**
5. **All sensitive data is excluded via .gitignore files**

## 🔒 Environment Variables

Remember to set up environment variables in deployment:
- Backend needs: `OPENAI_API_KEY`
- Frontend works without environment variables (has fallback mode)

## ✨ Next Steps

After uploading to GitHub:
1. Deploy frontend to Vercel/Netlify
2. Deploy backend to Vercel/Heroku
3. Update README files with live URLs
4. Add screenshots and demos
5. Share your repositories in your portfolio!
