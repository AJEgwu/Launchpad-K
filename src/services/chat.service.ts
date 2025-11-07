import type { ChatMessage } from '../types/chat.types';
import type { StudentProfile } from '../types/user.types';
import type { Roadmap } from '../types/roadmap.types';
import { llmService } from './llm.service';
import { mockLLMService } from './mock-llm.service';

export interface ChatContext {
  profile: StudentProfile;
  roadmap: Roadmap;
}

export class ChatService {
  private useMock: boolean = false;

  constructor(useMock: boolean = false) {
    this.useMock = useMock;
  }

  /**
   * Send a message and get a response with full context
   * Includes current student profile and roadmap in each request
   */
  async sendMessage(
    messages: ChatMessage[],
    context: ChatContext
  ): Promise<ChatMessage> {
    try {
      // Try real LLM service first if not in mock mode
      if (!this.useMock) {
        try {
          const response = await llmService.chatResponse(messages, context);
          return this.parseResponse(response);
        } catch (error) {
          console.warn('LLM service failed, falling back to mock:', error);
          // Fall back to mock service
        }
      }

      // Use mock service
      const response = await mockLLMService.chatResponse(messages, context);
      return this.parseResponse(response);
    } catch (error) {
      console.error('Chat service error:', error);
      throw new Error('Failed to get chat response');
    }
  }

  /**
   * Parse LLM response for suggested actions (roadmap updates)
   * Looks for patterns indicating roadmap modifications
   */
  private parseResponse(response: ChatMessage): ChatMessage {
    const content = response.content.toLowerCase();
    const suggestedActions = [];

    // Detect if the response suggests adding a milestone
    if (
      content.includes('add') &&
      (content.includes('milestone') || content.includes('skill') || content.includes('project'))
    ) {
      suggestedActions.push({
        type: 'add_milestone' as const,
        payload: {
          suggestion: 'The assistant suggested adding new content to your roadmap',
        },
      });
    }

    // Detect if the response suggests adjusting timeline
    if (
      content.includes('adjust') ||
      content.includes('timeline') ||
      content.includes('schedule') ||
      content.includes('pace')
    ) {
      suggestedActions.push({
        type: 'adjust_timeline' as const,
        payload: {
          suggestion: 'The assistant suggested adjusting your timeline',
        },
      });
    }

    // Detect if the response suggests updating a milestone
    if (
      content.includes('update') ||
      content.includes('modify') ||
      content.includes('change')
    ) {
      suggestedActions.push({
        type: 'update_milestone' as const,
        payload: {
          suggestion: 'The assistant suggested updating your roadmap',
        },
      });
    }

    // Add metadata if actions were detected
    if (suggestedActions.length > 0) {
      return {
        ...response,
        metadata: {
          suggestedActions,
        },
      };
    }

    return response;
  }

  /**
   * Get conversation summary for context
   */
  getConversationSummary(messages: ChatMessage[]): string {
    const recentMessages = messages.slice(-5); // Last 5 messages
    return recentMessages
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join('\n');
  }

  /**
   * Clear conversation history
   */
  clearHistory(): void {
    // This will be handled by the store
  }
}

// Export singleton instance
export const chatService = new ChatService();

// Export mock instance for testing/demo
export const mockChatService = new ChatService(true);
