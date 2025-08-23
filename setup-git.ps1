# Git Setup Script for Virtual Incident Assistant Chatbot

Write-Host "🚀 Setting up Git repository..." -ForegroundColor Green

# Check if Git is installed
try {
    git --version | Out-Null
    Write-Host "✅ Git is installed." -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first:" -ForegroundColor Red
    Write-Host "   Windows: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "   macOS: brew install git" -ForegroundColor Yellow
    Write-Host "   Linux: sudo apt-get install git" -ForegroundColor Yellow
    exit 1
}

# Initialize Git repository
Write-Host "📝 Initializing Git repository..." -ForegroundColor Yellow
git init

# Add all files
Write-Host "📝 Adding files to Git..." -ForegroundColor Yellow
git add .

# Create initial commit
Write-Host "📝 Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Virtual Incident Assistant Chatbot

- FastAPI backend with hybrid search (BM25 + FAISS)
- React frontend with TypeScript and Tailwind CSS
- PostgreSQL database with SQLAlchemy models
- RBAC implementation with 5 user roles
- Audit logging and health monitoring
- Docker Compose setup for full stack
- Complete documentation and setup scripts"

Write-Host "✅ Git repository initialized and files committed!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Yellow
Write-Host "1. Create a repository on GitHub/GitLab/Azure DevOps" -ForegroundColor Cyan
Write-Host "2. Add your remote: git remote add origin YOUR_REPOSITORY_URL" -ForegroundColor Cyan
Write-Host "3. Push to repository: git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Example repository URLs:" -ForegroundColor Gray
Write-Host "   GitHub: https://github.com/yourusername/incident-assistant.git" -ForegroundColor Gray
Write-Host "   GitLab: https://gitlab.com/yourusername/incident-assistant.git" -ForegroundColor Gray
Write-Host "   Azure DevOps: https://dev.azure.com/yourorg/yourproject/_git/incident-assistant" -ForegroundColor Gray
Write-Host "" 