#!/bin/bash

# Virtual Incident Assistant Chatbot Setup Script

set -e

echo "🚀 Setting up Virtual Incident Assistant Chatbot..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not available. Please install Docker Compose first."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "✅ .env file created. Please review and update as needed."
else
    echo "✅ .env file already exists."
fi

# Create frontend .env file if it doesn't exist
if [ ! -f frontend/.env ]; then
    echo "📝 Creating frontend .env file..."
    echo "REACT_APP_API_URL=http://localhost:8000" > frontend/.env
    echo "✅ Frontend .env file created."
else
    echo "✅ Frontend .env file already exists."
fi

echo ""
echo "🎯 Setup complete! You can now:"
echo ""
echo "1. Start the full stack with Docker:"
echo "   docker compose up --build"
echo ""
echo "2. Or run locally:"
echo "   # Backend"
echo "   python -m venv .venv"
echo "   source .venv/bin/activate  # or .\\.venv\\Scripts\\activate on Windows"
echo "   pip install -r requirements.txt"
echo "   uvicorn app.main:app --reload"
echo ""
echo "   # Frontend (in another terminal)"
echo "   cd frontend"
echo "   npm install"
echo "   npm start"
echo ""
echo "🌐 Access the application:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend API: http://localhost:8000/docs"
echo "" 