import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage as ChatMessageType } from '../types';
import { chatService } from '../services/api';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { Bot, AlertCircle } from 'lucide-react';

interface ChatInterfaceProps {
  userRole: string;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ userRole }) => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (content: string, sender: 'user' | 'assistant', metadata?: {
    citations?: any[];
    suggested_tickets?: any[];
    experts?: any[];
  }) => {
    const newMessage: ChatMessageType = {
      id: Date.now().toString(),
      content,
      sender,
      timestamp: new Date(),
      ...metadata,
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    addMessage(message, 'user');
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatService.query({
        message,
        filters: { role: userRole },
      });

      // Add assistant response
      addMessage(response.answer, 'assistant', {
        citations: response.citations,
        suggested_tickets: response.suggested_tickets,
        experts: response.experts,
      });
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to get response. Please try again.');
      addMessage('Sorry, I encountered an error while processing your request. Please try again.', 'assistant');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6 text-primary-500" />
            <div>
              <h1 className="text-xl font-semibold">Incident Assistant</h1>
              <p className="text-sm text-gray-500">AI-powered support for incident management</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Role: <span className="font-medium">{userRole}</span>
            </span>
            <button
              onClick={clearChat}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded"
            >
              Clear Chat
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <Bot className="w-16 h-16 text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">
              Welcome to Incident Assistant
            </h2>
            <p className="text-gray-500 max-w-md">
              Ask me about incidents, get RCA summaries, find experts, or discover similar tickets.
              I'm here to help you resolve issues faster.
            </p>
            <div className="mt-6 text-sm text-gray-400">
              <p>Try asking:</p>
              <ul className="mt-2 space-y-1">
                <li>• "Who resolved similar incidents in the past?"</li>
                <li>• "Show me the RCA for incident 123"</li>
                <li>• "Find experts for database issues"</li>
                <li>• "What are the common causes of timeouts?"</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex justify-start p-4">
                <div className="bg-gray-100 rounded-lg p-4 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
                    <span className="text-gray-600">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-4 mb-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        disabled={messages.length === 0 && !isLoading}
      />
    </div>
  );
};

export default ChatInterface; 