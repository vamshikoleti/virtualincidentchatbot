export interface ChatQuery {
  message: string;
  incident_id?: string;
  filters?: Record<string, any>;
}

export interface ChatAnswer {
  answer: string;
  citations: Citation[];
  suggested_tickets: SuggestedTicket[];
  experts: Expert[];
  trace_id?: string;
}

export interface Citation {
  type: string;
  id: number;
  snippet: string;
}

export interface SuggestedTicket {
  id: number;
  title?: string;
  description?: string;
  service?: string;
  priority?: string;
  status?: string;
  resolver_user_id?: string;
  created_at?: string;
}

export interface Expert {
  user_id: string;
  reason: string;
  expertise?: string[];
  resolved_count?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'L1' | 'L2' | 'SME' | 'Manager' | 'Security';
  teams: string[];
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  citations?: Citation[];
  suggested_tickets?: SuggestedTicket[];
  experts?: Expert[];
} 