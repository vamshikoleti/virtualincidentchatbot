# Virtual Incident Assistant Chatbot Setup Script (PowerShell)

Write-Host "🚀 Setting up Virtual Incident Assistant Chatbot..." -ForegroundColor Green

# Check if Docker is installed
try {
    docker --version | Out-Null
    Write-Host "✅ Docker is installed." -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not installed. Please install Docker Desktop first." -ForegroundColor Red
    exit 1
}

# Check if Docker Compose is available
try {
    docker compose version | Out-Null
    Write-Host "✅ Docker Compose is available." -ForegroundColor Green
} catch {
    Write-Host "❌ Docker Compose is not available. Please install Docker Compose first." -ForegroundColor Red
    exit 1
}

# Create .env file if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item "env.example" ".env"
    Write-Host "✅ .env file created. Please review and update as needed." -ForegroundColor Green
} else {
    Write-Host "✅ .env file already exists." -ForegroundColor Green
}

# Create frontend .env file if it doesn't exist
if (-not (Test-Path "frontend\.env")) {
    Write-Host "📝 Creating frontend .env file..." -ForegroundColor Yellow
    "REACT_APP_API_URL=http://localhost:8000" | Out-File -FilePath "frontend\.env" -Encoding UTF8
    Write-Host "✅ Frontend .env file created." -ForegroundColor Green
} else {
    Write-Host "✅ Frontend .env file already exists." -ForegroundColor Green
}

Write-Host ""
Write-Host "🎯 Setup complete! You can now:" -ForegroundColor Green
Write-Host ""
Write-Host "1. Start the full stack with Docker:" -ForegroundColor Cyan
Write-Host "   docker compose up --build"
Write-Host ""
Write-Host "2. Or run locally:" -ForegroundColor Cyan
Write-Host "   # Backend"
Write-Host "   python -m venv .venv"
Write-Host "   .\.venv\Scripts\Activate.ps1"
Write-Host "   pip install -r requirements.txt"
Write-Host "   uvicorn app.main:app --reload"
Write-Host ""
Write-Host "   # Frontend (in another terminal)"
Write-Host "   cd frontend"
Write-Host "   npm install"
Write-Host "   npm start"
Write-Host ""
Write-Host "🌐 Access the application:" -ForegroundColor Cyan
Write-Host "   - Frontend: http://localhost:3000"
Write-Host "   - Backend API: http://localhost:8000/docs"
Write-Host "" 