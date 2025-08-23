# Virtual Incident Assistance Chatbot

A complete full-stack application implementing the Virtual Incident Assistance Chatbot as per the HLD. Includes a FastAPI backend with RAG capabilities and a modern React frontend.

## Architecture

- **Backend**: FastAPI with SQLAlchemy, hybrid search (BM25 + FAISS), RBAC, audit logging
- **Frontend**: React with TypeScript, Tailwind CSS, real-time chat interface
- **Database**: PostgreSQL for structured data, Redis for caching
- **Search**: In-memory hybrid retrieval (BM25 + vector similarity)

## Quick Start (Docker - Recommended)

1. **Start all services**:
   ```bash
   docker compose up --build
   ```

2. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/docs
   - Database: localhost:5432

## Quick Start (Local Development)

### Backend Setup
```bash
cd incident-assistant
python -m venv .venv
# Windows
.\.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd incident-assistant/frontend
npm install
npm start
```

### Database Setup (Local)
```bash
# Start PostgreSQL and Redis
docker compose up db redis -d

# Initialize database
python -c "from app.db.init_db import init_db; init_db()"
```

## Features

### Backend
- **Hybrid Search**: BM25 + FAISS vector similarity
- **RBAC**: Role-based access control (L1/L2/SME/Manager/Security)
- **Audit Logging**: Complete request/response tracking
- **API Endpoints**: Chat queries, health checks, streaming responses
- **Database Models**: Incidents, RCAs, knowledge articles, embeddings, audit events

### Frontend
- **Modern Chat Interface**: Clean, responsive design
- **Role Selection**: Visual role picker with access level indicators
- **Real-time Messaging**: Live chat with loading states
- **Rich Content Display**: Citations, tickets, expert recommendations
- **Health Monitoring**: Backend connection status
- **Responsive Design**: Works on desktop and mobile

## API Endpoints

- `POST /api/v1/chat/query` - Send chat messages
- `POST /api/v1/chat/query/stream` - Streaming chat responses
- `GET /api/v1/health` - Health check

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql+psycopg2://app:app@localhost:5432/incidentdb
REDIS_URL=redis://localhost:6379/0
CORS_ALLOW_ORIGINS=*
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000
```

## Development

### Project Structure
```
incident-assistant/
├── app/                    # Backend FastAPI application
│   ├── api/v1/            # API routes
│   ├── db/                # Database models and session
│   ├── services/          # Business logic
│   ├── security/          # RBAC and authentication
│   └── telemetry/         # Audit logging
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API integration
│   │   └── types/         # TypeScript definitions
│   └── public/            # Static assets
├── docker-compose.yml     # Full stack orchestration
└── requirements.txt       # Python dependencies
```

### Key Components

**Backend**:
- `HybridRetrievalService`: In-memory search with BM25 + FAISS
- `RBAC`: Role-based access control
- `AuditEvent`: Complete request tracking
- `Database Models`: Structured data storage

**Frontend**:
- `ChatInterface`: Main chat component with state management
- `ChatMessage`: Rich message display with citations
- `UserRoleSelector`: Role-based access UI
- `API Service`: Backend communication layer

## Testing

### Backend
```bash
# Run backend tests (when implemented)
pytest

# Test API endpoints
curl -X POST http://localhost:8000/api/v1/chat/query \
  -H "Content-Type: application/json" \
  -H "X-User-Role: L1" \
  -d '{"message": "Who resolved similar incidents?"}'
```

### Frontend
```bash
cd frontend
npm test
```

## Deployment

### Production Build
```bash
# Backend
docker build -t incident-assistant-backend .

# Frontend
cd frontend
npm run build
docker build -t incident-assistant-frontend .
```

### Environment Setup
- Configure production database URLs
- Set up proper CORS origins
- Enable SSL/TLS
- Configure logging and monitoring

## Next Steps

### Phase 2 Enhancements
- **Real Indexing**: Replace in-memory with OpenSearch/Elasticsearch
- **OIDC Auth**: Replace header-based roles with proper authentication
- **Connectors**: Implement Jira, Confluence, ServiceNow integrations
- **Embeddings**: Use sentence-transformers for real vector embeddings
- **Streaming**: Implement proper SSE streaming responses

### Phase 3 Features
- **Teams/Slack Integration**: Bot framework adapters
- **Advanced RBAC**: Fine-grained permissions
- **Analytics**: Usage metrics and performance monitoring
- **Caching**: Redis-based response caching
- **Monitoring**: OpenTelemetry integration

## Troubleshooting

### Common Issues
1. **Backend Connection Failed**: Ensure PostgreSQL and Redis are running
2. **CORS Errors**: Check CORS_ALLOW_ORIGINS configuration
3. **Database Connection**: Verify DATABASE_URL and credentials
4. **Frontend Build Issues**: Clear node_modules and reinstall dependencies

### Logs
```bash
# View all service logs
docker compose logs -f

# View specific service
docker compose logs -f api
docker compose logs -f frontend
```

## Contributing

1. Follow the existing code structure
2. Add tests for new features
3. Update documentation
4. Ensure RBAC compliance
5. Add audit logging for new endpoints 