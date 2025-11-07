import React, { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle, Trash2 } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { SuggestionChips } from './SuggestionChips';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { Button } from '../shared/Button';
import { useChatStore } from '../../stores/chatStore';
import { useUserStore } from '../../stores/userStore';
import { useRoadmapStore } from '../../stores/roadmapStore';
import type { ChatMessage } from '../../types';

const COMMON_SUGGESTIONS = [
  "What should I focus on next?",
  "How can I improve my roadmap?",
  "What skills are most important?",
  "How do I prepare for interviews?",
  "Am I ready to apply for jobs?",
];

export const ChatInterface: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [pendingAction, setPendingAction] = useState<ChatMessage | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  
  const { messages, loading, error, addMessage, setLoading, setError, clearHistory } = useChatStore();
  const profile = useUserStore((state) => state.profile);
  const { roadmap, setRoadmap } = useRoadmapStore();

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || loading) return;
    if (!profile || !roadmap) {
      setError('Please complete onboarding and generate a roadmap first');
      return;
    }

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };

    addMessage(userMessage);
    setInputValue('');
    setLoading(true);
    setError(null);

    try {
      // Import chat service dynamically
      const { chatService } = await import('../../services/chat.service');
      
      // Send message with full context
      const assistantMessage = await chatService.sendMessage(
        [...messages, userMessage],
        { profile, roadmap }
      );

      addMessage(assistantMessage);
      
      // Check if the response contains suggested actions
      if (assistantMessage.metadata?.suggestedActions && assistantMessage.metadata.suggestedActions.length > 0) {
        setPendingAction(assistantMessage);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setError('Failed to get response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleApplyChanges = () => {
    if (!pendingAction || !roadmap) return;

    // For now, we'll just acknowledge the suggestion
    // In a full implementation, this would parse the suggestion and apply specific changes
    const updatedRoadmap = {
      ...roadmap,
      updatedAt: new Date().toISOString(),
    };

    setRoadmap(updatedRoadmap);
    setPendingAction(null);

    // Add a system message confirming the update
    const confirmationMessage: ChatMessage = {
      id: `msg-${Date.now()}-system`,
      role: 'assistant',
      content: 'Great! I\'ve noted your interest in these changes. You can manually update your roadmap in the Roadmap view.',
      timestamp: new Date().toISOString(),
    };
    addMessage(confirmationMessage);
  };

  const handleDismissChanges = () => {
    setPendingAction(null);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all chat history? This cannot be undone.')) {
      clearHistory();
      setPendingAction(null);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-200px)] bg-[#FFF8F0]">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Career Copilot</h2>
            <p className="text-sm text-gray-600 mt-1">
              Your AI assistant for career guidance and roadmap planning
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-900 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
              aria-label="Clear chat history"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div 
        className="flex-1 overflow-y-auto px-6 py-4 space-y-4" 
        role="log" 
        aria-live="polite" 
        aria-atomic="false"
        aria-label="Chat messages"
      >
        {messages.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="inline-block p-4 bg-white rounded-full shadow-md mb-4">
              <svg
                className="w-12 h-12 text-[#D32F2F]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Welcome to Career Copilot!
            </h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              I'm here to help you navigate your career journey. Ask me anything about your
              roadmap, skills, opportunities, or interview preparation.
            </p>
            <SuggestionChips
              suggestions={COMMON_SUGGESTIONS}
              onSuggestionClick={handleSuggestionClick}
              disabled={loading || !profile || !roadmap}
            />
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {loading && (
          <div className="flex justify-start mb-4" role="status" aria-live="polite">
            <div className="bg-gray-100 rounded-2xl px-4 py-3">
              <LoadingSpinner size="sm" color="primary" label="Career Copilot is thinking" />
            </div>
          </div>
        )}

        {error && (
          <div
            className="bg-red-50 border-2 border-red-200 rounded-lg px-4 py-3 text-red-800"
            role="alert"
            aria-live="assertive"
          >
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {pendingAction && pendingAction.metadata?.suggestedActions && (
          <div
            className="bg-blue-50 border-2 border-[#1565C0] rounded-lg px-4 py-4"
            role="alert"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#1565C0] flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <p className="font-semibold text-[#1565C0] mb-2">
                  Roadmap Update Suggested
                </p>
                <p className="text-sm text-gray-700 mb-3">
                  The assistant has suggested changes to your roadmap. Would you like to review and apply these changes?
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={handleApplyChanges}
                    className="text-sm py-2 px-4"
                    aria-label="Review and apply suggested roadmap changes"
                  >
                    Review Changes
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleDismissChanges}
                    className="text-sm py-2 px-4"
                    aria-label="Dismiss suggested changes"
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} aria-hidden="true" />
      </div>

      {/* Input Area */}
      <footer className="bg-white border-t-2 border-gray-200 px-6 py-4">
        {messages.length > 0 && (
          <SuggestionChips
            suggestions={COMMON_SUGGESTIONS}
            onSuggestionClick={handleSuggestionClick}
            disabled={loading || !profile || !roadmap}
          />
        )}
        
        <form onSubmit={handleSubmit} className="flex gap-3" aria-label="Send message form">
          <label htmlFor="chat-input" className="sr-only">
            Type your message to Career Copilot
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about your career journey..."
            disabled={loading || !profile || !roadmap}
            rows={1}
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D32F2F] focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Chat message input"
            aria-describedby={(!profile || !roadmap) ? "chat-disabled-message" : undefined}
            style={{ minHeight: '48px', maxHeight: '120px' }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || loading || !profile || !roadmap}
            className="px-6 py-3 bg-[#D32F2F] text-white rounded-lg font-medium hover:bg-[#B71C1C] focus:outline-none focus:ring-2 focus:ring-[#D32F2F] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2"
            aria-label="Send message to Career Copilot"
          >
            <Send className="w-5 h-5" aria-hidden="true" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
        
        {(!profile || !roadmap) && (
          <p id="chat-disabled-message" className="text-sm text-gray-500 mt-2" role="status">
            Complete onboarding and generate a roadmap to start chatting
          </p>
        )}
      </footer>
    </div>
  );
};
