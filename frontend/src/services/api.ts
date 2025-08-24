import axios from 'axios';
import { ChatQuery, ChatAnswer } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include user role
api.interceptors.request.use((config) => {
  const userRole = localStorage.getItem('userRole') || 'L1';
  config.headers['X-User-Role'] = userRole;
  return config;
});

export const chatService = {
  async query(data: ChatQuery): Promise<ChatAnswer> {
    const response = await api.post('/api/v1/chat/query', data);
    return response.data;
  },

  async queryStream(data: ChatQuery): Promise<ReadableStream<Uint8Array>> {
    const response = await fetch(`${API_BASE_URL}/api/v1/chat/query/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-User-Role': localStorage.getItem('userRole') || 'L1',
      },
      body: JSON.stringify(data),
    });

    if (!response.body) {
      throw new Error('No response body');
    }

    // The stream returns Uint8Array chunks for SSE; parsing is handled by the caller
    return response.body as ReadableStream<Uint8Array>;
  },
};

export const healthService = {
  async check(): Promise<{ status: string }> {
    const response = await api.get('/api/v1/health');
    return response.data;
  },
};

export default api; 