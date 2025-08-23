# Incident Assistant Frontend

A modern React frontend for the Virtual Incident Assistance Chatbot, built with TypeScript, Tailwind CSS, and integrated with the FastAPI backend.

## Features

- **Modern Chat Interface**: Clean, responsive chat UI with real-time messaging
- **Role-Based Access**: Select your role (L1, L2, SME, Manager, Security) to control access levels
- **Rich Message Display**: View citations, suggested tickets, and expert recommendations
- **Real-time Streaming**: Support for SSE streaming responses
- **Backend Health Monitoring**: Automatic backend connection status checking
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js 16+ and npm
- Backend running on http://localhost:8000 (see backend README)

## Quick Start

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser**:
   Navigate to http://localhost:3000

## Development

### Project Structure

```
src/
├── components/          # React components
│   ├── ChatInterface.tsx    # Main chat interface
│   ├── ChatInput.tsx        # Message input component
│   ├── ChatMessage.tsx      # Individual message display
│   └── UserRoleSelector.tsx # Role selection component
├── services/            # API services
│   └── api.ts              # Backend API integration
├── types/               # TypeScript type definitions
│   └── index.ts            # API and component types
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
└── index.css            # Global styles with Tailwind
```

### Key Components

- **ChatInterface**: Manages conversation state and integrates all chat components
- **ChatMessage**: Displays individual messages with citations, tickets, and experts
- **ChatInput**: Form component with validation and submission handling
- **UserRoleSelector**: Role selection with visual feedback

### API Integration

The frontend communicates with the backend through:
- REST API for chat queries (`/api/v1/chat/query`)
- SSE streaming for real-time responses (`/api/v1/chat/query/stream`)
- Health check endpoint (`/api/v1/health`)

### Styling

Built with Tailwind CSS for:
- Responsive design
- Consistent spacing and colors
- Dark/light mode support (ready for future implementation)
- Custom animations and transitions

## Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Integration with Backend

The frontend automatically:
- Checks backend health on startup
- Sends user role in request headers (`X-User-Role`)
- Handles API errors gracefully
- Displays loading states during requests

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

1. Build the production version:
   ```bash
   npm run build
   ```

2. Serve the `build` folder with any static file server

3. Ensure the backend is accessible at the configured API URL

## Troubleshooting

### Backend Connection Issues
- Ensure the backend is running on http://localhost:8000
- Check CORS settings in the backend
- Verify network connectivity

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility
- Verify all dependencies are installed

### Runtime Issues
- Check browser console for errors
- Verify API endpoints are accessible
- Ensure proper CORS configuration 