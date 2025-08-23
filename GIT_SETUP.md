# Git Setup Guide for Virtual Incident Assistant Chatbot

This guide will help you set up Git and push the code to your repository.

## Prerequisites

1. **Install Git** (if not already installed):
   - Windows: Download from https://git-scm.com/download/win
   - macOS: `brew install git` or download from https://git-scm.com/download/mac
   - Linux: `sudo apt-get install git` (Ubuntu/Debian) or `sudo yum install git` (CentOS/RHEL)

2. **Create a GitHub/GitLab repository** (if you haven't already)

## Setup Commands

Run these commands in the `incident-assistant` directory:

### 1. Initialize Git Repository
```bash
git init
```

### 2. Configure Git (if not already configured)
```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 3. Add All Files
```bash
git add .
```

### 4. Create Initial Commit
```bash
git commit -m "Initial commit: Virtual Incident Assistant Chatbot

- FastAPI backend with hybrid search (BM25 + FAISS)
- React frontend with TypeScript and Tailwind CSS
- PostgreSQL database with SQLAlchemy models
- RBAC implementation with 5 user roles
- Audit logging and health monitoring
- Docker Compose setup for full stack
- Complete documentation and setup scripts"
```

### 5. Add Remote Repository
Replace `YOUR_REPOSITORY_URL` with your actual repository URL:
```bash
git remote add origin YOUR_REPOSITORY_URL
```

### 6. Push to Repository
```bash
git branch -M main
git push -u origin main
```

## Repository URL Examples

- **GitHub**: `https://github.com/yourusername/incident-assistant.git`
- **GitLab**: `https://gitlab.com/yourusername/incident-assistant.git`
- **Azure DevOps**: `https://dev.azure.com/yourorg/yourproject/_git/incident-assistant`

## Complete Setup Script

You can also run this complete setup script (save as `setup-git.ps1` for Windows):

```powershell
# Git Setup Script for Virtual Incident Assistant Chatbot

Write-Host "🚀 Setting up Git repository..." -ForegroundColor Green

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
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
```

## File Structure Being Committed

```
incident-assistant/
├── app/                          # Backend FastAPI application
│   ├── api/v1/                  # API routes
│   │   ├── chat.py              # Chat endpoints
│   │   └── health.py            # Health check
│   ├── db/                      # Database layer
│   │   ├── models.py            # SQLAlchemy models
│   │   ├── session.py           # Database session
│   │   └── init_db.py           # Database initialization
│   ├── security/                # Security and RBAC
│   │   └── rbac.py              # Role-based access control
│   ├── services/                # Business logic
│   │   └── retrieval.py         # Hybrid search service
│   ├── telemetry/               # Monitoring and audit
│   │   └── audit.py             # Audit logging
│   ├── connectors/              # External integrations
│   │   ├── jira.py              # Jira connector stub
│   │   └── confluence.py        # Confluence connector stub
│   ├── main.py                  # FastAPI application
│   └── settings.py              # Configuration
├── frontend/                     # React frontend
│   ├── public/                  # Static assets
│   │   └── index.html           # Main HTML file
│   ├── src/                     # React source code
│   │   ├── components/          # React components
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   └── UserRoleSelector.tsx
│   │   ├── services/            # API services
│   │   │   └── api.ts           # Backend integration
│   │   ├── types/               # TypeScript definitions
│   │   │   └── index.ts         # Type definitions
│   │   ├── App.tsx              # Main React component
│   │   ├── index.tsx            # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json             # Node.js dependencies
│   ├── tailwind.config.js       # Tailwind CSS config
│   ├── postcss.config.js        # PostCSS config
│   └── Dockerfile               # Frontend container
├── scripts/                      # Setup and utility scripts
│   ├── setup.sh                 # Linux/macOS setup script
│   └── setup.ps1                # Windows PowerShell setup
├── docker-compose.yml           # Full stack orchestration
├── Dockerfile                   # Backend container
├── requirements.txt             # Python dependencies
├── env.example                  # Environment variables template
├── .gitignore                   # Git ignore patterns
├── README.md                    # Main documentation
└── GIT_SETUP.md                 # This file
```

## Important Notes

1. **Environment Files**: The `.env` files are in `.gitignore` for security. Users should copy from `env.example`.

2. **Dependencies**: The repository includes:
   - `requirements.txt` for Python dependencies
   - `package.json` for Node.js dependencies
   - `Dockerfile` and `docker-compose.yml` for containerization

3. **Documentation**: Complete setup and usage instructions are in the main `README.md`.

4. **Security**: No sensitive data (API keys, passwords) is included in the repository.

## After Pushing

Once you've pushed to your repository, others can clone and run:

```bash
git clone YOUR_REPOSITORY_URL
cd incident-assistant
./scripts/setup.sh  # or .\scripts\setup.ps1 on Windows
docker compose up --build
``` 