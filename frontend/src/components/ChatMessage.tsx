import React from 'react';
import { ChatMessage as ChatMessageType, Citation, SuggestedTicket, Expert } from '../types/index.ts';
import { MessageSquare, FileText, Users, ExternalLink } from 'lucide-react';
import clsx from 'clsx';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={clsx(
      'flex gap-3 p-4 animate-fade-in',
      isUser ? 'justify-end' : 'justify-start'
    )}>
      <div className={clsx(
        'max-w-3xl rounded-lg p-4',
        isUser 
          ? 'bg-primary-500 text-white' 
          : 'bg-gray-100 text-gray-900'
      )}>
        <div className="flex items-start gap-2">
          {!isUser && (
            <MessageSquare className="w-5 h-5 mt-0.5 text-primary-500 flex-shrink-0" />
          )}
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{message.content}</p>
            
            {/* Citations */}
            {message.citations && message.citations.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm font-medium">Sources</span>
                </div>
                <div className="space-y-2">
                  {message.citations.map((citation, index) => (
                    <div key={index} className="text-sm bg-white rounded p-2 border">
                      <div className="flex items-center justify-between">
                        <span className="font-medium capitalize">{citation.type} #{citation.id}</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                      <p className="text-gray-600 mt-1">{citation.snippet}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Tickets */}
            {message.suggested_tickets && message.suggested_tickets.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm font-medium">Related Incidents</span>
                </div>
                <div className="space-y-2">
                  {message.suggested_tickets.map((ticket, index) => (
                    <div key={index} className="text-sm bg-white rounded p-2 border">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">#{ticket.id}</span>
                        <span className={clsx(
                          'px-2 py-1 rounded text-xs',
                          ticket.priority === 'High' ? 'bg-red-100 text-red-800' :
                          ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        )}>
                          {ticket.priority || 'Normal'}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-1">{ticket.title}</p>
                      {ticket.service && (
                        <p className="text-xs text-gray-500 mt-1">Service: {ticket.service}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experts */}
            {message.experts && message.experts.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium">Recommended Experts</span>
                </div>
                <div className="space-y-2">
                  {message.experts.map((expert, index) => (
                    <div key={index} className="text-sm bg-white rounded p-2 border">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{expert.user_id}</span>
                        {expert.resolved_count && (
                          <span className="text-xs text-gray-500">
                            {expert.resolved_count} incidents resolved
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mt-1">{expert.reason}</p>
                      {expert.expertise && expert.expertise.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {expert.expertise.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage; 