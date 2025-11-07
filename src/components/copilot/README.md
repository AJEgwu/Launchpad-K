# Career Copilot Chat Components

This directory contains the implementation of the Career Copilot chatbot feature for LaunchPad.

## Components

### ChatInterface
The main chat interface component that provides:
- Message list with auto-scroll to latest message
- Text input area with keyboard shortcuts (Enter to send, Shift+Enter for new line)
- Suggestion chips for common queries
- Loading states during LLM processing
- Error handling and display
- Clear history functionality
- Roadmap update suggestions with user confirmation
- Full context awareness (student profile + roadmap)

**Location:** `src/components/copilot/ChatInterface.tsx`

### MessageBubble
Displays individual chat messages with:
- Different styling for user vs assistant messages
- Timestamp display
- Proper text wrapping and formatting
- Accessibility labels

**Location:** `src/components/copilot/MessageBubble.tsx`

### SuggestionChips
Displays clickable suggestion chips for common queries:
- "What should I focus on next?"
- "How can I improve my roadmap?"
- "What skills are most important?"
- "How do I prepare for interviews?"
- "Am I ready to apply for jobs?"

**Location:** `src/components/copilot/SuggestionChips.tsx`

## Services

### ChatService
Handles chat logic and LLM integration:
- Sends messages with full context (profile + roadmap)
- Automatically falls back to mock service if LLM fails
- Parses responses for suggested actions (roadmap updates)
- Provides conversation summary utilities

**Location:** `src/services/chat.service.ts`

## State Management

### ChatStore
Zustand store with localStorage persistence:
- Stores all chat messages
- Automatically persists to localStorage
- Loads previous messages on mount
- Provides methods to add, update, delete, and clear messages

**Location:** `src/stores/chatStore.ts`

## Features Implemented

### ✅ Task 11.1: Create chat UI components
- Built ChatInterface with message list and input area
- Created MessageBubble component for user and assistant messages
- Added SuggestionChips for common queries
- Implemented auto-scroll to latest message

### ✅ Task 11.2: Implement chat service logic
- Created sendMessage function that calls LLM service with context
- Includes current student profile and roadmap in each request
- Parses LLM response for suggested actions (roadmap updates)

### ✅ Task 11.3: Wire chat to roadmap updates
- Detects roadmap modification suggestions in chat responses
- Prompts user to apply suggested changes
- Updates roadmapStore when user accepts suggestions
- Persists changes to localStorage

### ✅ Task 11.4: Add chat history persistence
- Saves messages to chatStore
- Persists chat history to localStorage
- Loads previous messages on component mount
- Added clear history functionality

## Usage

```tsx
import { ChatInterface } from './components/copilot';

function CopilotPage() {
  return (
    <div className="container">
      <ChatInterface />
    </div>
  );
}
```

## Requirements Met

- **Requirement 5.1**: Career Copilot chat interface accessible from main navigation ✅
- **Requirement 5.2**: Includes current student profile, Roadmap JSON, and constraints as context ✅
- **Requirement 5.3**: Responds to queries about role differences, timeline adjustments, and focus recommendations ✅
- **Requirement 5.4**: Updates local Roadmap state when Career Copilot suggests changes ✅
- **Requirement 5.5**: Persists chat history to Local Storage for the current session ✅

## Accessibility

- Full keyboard navigation support
- ARIA labels for all interactive elements
- Screen reader friendly message structure
- Focus management for input field
- Clear visual feedback for all actions

## Error Handling

- Graceful fallback to mock service if LLM fails
- Clear error messages displayed to users
- Validation for required context (profile + roadmap)
- Retry logic in LLM service

## Future Enhancements

- Voice input support
- Message editing and deletion
- Export chat history
- More sophisticated roadmap update parsing
- Suggested action previews before applying
- Multi-turn conversation context optimization
