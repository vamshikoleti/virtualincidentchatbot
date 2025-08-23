import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const chatSchema = z.object({
  message: z.string().min(1, 'Message is required').max(1000, 'Message too long'),
});

type ChatFormData = z.infer<typeof chatSchema>;

interface ChatInputProps {
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, disabled }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChatFormData>({
    resolver: zodResolver(chatSchema),
  });

  const onSubmit = async (data: ChatFormData) => {
    if (isSubmitting || isLoading) return;
    
    setIsSubmitting(true);
    try {
      await onSendMessage(data.message);
      reset();
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border-t bg-white p-4">
      <div className="flex gap-2">
        <div className="flex-1">
          <textarea
            {...register('message')}
            onKeyPress={handleKeyPress}
            placeholder="Ask about incidents, RCAs, or get expert recommendations..."
            className={`
              w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500
              ${errors.message ? 'border-red-500' : 'border-gray-300'}
              ${disabled || isLoading ? 'bg-gray-100 cursor-not-allowed' : ''}
            `}
            rows={2}
            disabled={disabled || isLoading}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={disabled || isLoading || isSubmitting}
          className={`
            px-4 py-2 rounded-lg flex items-center gap-2 transition-colors
            ${disabled || isLoading || isSubmitting
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary-500 text-white hover:bg-primary-600'
            }
          `}
        >
          {isLoading || isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatInput; 