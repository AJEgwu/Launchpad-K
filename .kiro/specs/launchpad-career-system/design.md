# LaunchPad Design Document

## Overview

LaunchPad is a fully client-side React application that provides AI-powered career guidance for students. The system runs entirely in the browser, using local storage for persistence and LLM API calls for intelligent reasoning. The architecture prioritizes modularity, offline capability, and a clean separation between UI components, state management, and data services.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    UI[React UI Components]
    State[State Management - Zustand]
    Storage[Local Storage Service]
    LLM[LLM Service - GPT Integration]
    Data[Static Data Catalogs]
    
    UI --> State
    State --> Storage
    State --> LLM
    State --> Data
    Storage --> Browser[(Browser Storage)]
    LLM --> API[OpenAI API]
```

### Technology Stack

- **Framework**: React 18 with Vite
- **Styling**: TailwindCSS with custom design tokens
- **State Management**: Zustand (lightweight, simple API)
- **Routing**: React Router v6
- **Storage**: localStorage with IndexedDB fallback for larger datasets
- **LLM Integration**: OpenAI API (GPT-4 or GPT-5)
- **Charts**: Recharts for analytics visualizations
- **Icons**: Lucide React
- **Type Safety**: TypeScript

### Design Principles

1. **Local-First**: All data persists locally; no backend dependencies
2. **Progressive Enhancement**: Core features work without LLM; AI enhances experience
3. **Modular Architecture**: Clear separation of concerns for maintainability
4. **Responsive Design**: Mobile-first approach with desktop optimization
5. **Performance**: Lazy loading, code splitting, optimized bundle size

## Components and Interfaces

### Core Component Structure

```
src/
├── components/
│   ├── onboarding/
│   │   ├── OnboardingFlow.tsx
│   │   ├── QuestionStep.tsx
│   │   └── ProgressIndicator.tsx
│   ├── roadmap/
│   │   ├── RoadmapView.tsx
│   │   ├── PhaseColumn.tsx
│   │   ├── MilestoneCard.tsx
│   │   └── SkillTag.tsx
│   ├── copilot/
│   │   ├── ChatInterface.tsx
│   │   ├── MessageBubble.tsx
│   │   └── SuggestionChips.tsx
│   ├── interview/
│   │   ├── InterviewStudio.tsx
│   │   ├── QuestionPrompt.tsx
│   │   ├── AnswerInput.tsx
│   │   └── FeedbackPanel.tsx
│   ├── portfolio/
│   │   ├── PortfolioView.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ReadinessScore.tsx
│   ├── opportunities/
│   │   ├── OpportunityList.tsx
│   │   ├── OpportunityCard.tsx
│   │   └── FitScoreIndicator.tsx
│   ├── analytics/
│   │   ├── AnalyticsDashboard.tsx
│   │   ├── RolePopularityChart.tsx
│   │   └── SkillGapSummary.tsx
│   └── shared/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Modal.tsx
│       └── LoadingSpinner.tsx
├── services/
│   ├── llm.service.ts
│   ├── storage.service.ts
│   ├── roadmap.service.ts
│   ├── matching.service.ts
│   └── analytics.service.ts
├── stores/
│   ├── userStore.ts
│   ├── roadmapStore.ts
│   ├── chatStore.ts
│   └── interviewStore.ts
├── data/
│   ├── skills-catalog.json
│   ├── opportunities.json
│   ├── sponsors.json
│   └── mock-analytics.json
├── types/
│   ├── user.types.ts
│   ├── roadmap.types.ts
│   ├── opportunity.types.ts
│   └── interview.types.ts
└── utils/
    ├── fit-score.ts
    ├── date-helpers.ts
    └── validation.ts
```

### Key Component Interfaces

#### OnboardingFlow Component
```typescript
interface OnboardingFlowProps {
  onComplete: (profile: StudentProfile) => void;
}

interface StudentProfile {
  id: string;
  name: string;
  major: string;
  interests: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  graduationDate: string;
  location: string;
  constraints: Constraint[];
  targetRoles: string[];
}
```

#### RoadmapView Component
```typescript
interface RoadmapViewProps {
  roadmap: Roadmap;
  onMilestoneToggle: (milestoneId: string) => void;
}

interface Roadmap {
  id: string;
  studentId: string;
  tracks: Track[];
  createdAt: string;
  updatedAt: string;
}

interface Track {
  id: string;
  name: string;
  phases: Phase[];
}

interface Phase {
  id: string;
  name: string;
  order: number;
  milestones: Milestone[];
}

interface Milestone {
  id: string;
  name: string;
  description: string;
  skills: string[];
  projects: string[];
  resources: Resource[];
  sponsorTags: string[];
  status: 'not_started' | 'in_progress' | 'completed';
}
```

#### ChatInterface Component
```typescript
interface ChatInterfaceProps {
  studentProfile: StudentProfile;
  roadmap: Roadmap;
  onRoadmapUpdate: (updatedRoadmap: Roadmap) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: {
    suggestedActions?: Action[];
  };
}
```

#### InterviewStudio Component
```typescript
interface InterviewStudioProps {
  studentProfile: StudentProfile;
  onSessionComplete: (session: InterviewSession) => void;
}

interface InterviewSession {
  id: string;
  role: string;
  company?: string;
  questions: InterviewQuestion[];
  answers: InterviewAnswer[];
  overallScore: number;
  createdAt: string;
}

interface InterviewQuestion {
  id: string;
  text: string;
  category: string;
}

interface InterviewAnswer {
  questionId: string;
  text: string;
  score: number;
  feedback: string;
  improvements: string[];
}
```

## Data Models

### Student Profile Schema
```typescript
{
  id: string;
  name: string;
  major: string;
  interests: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  graduationDate: string; // ISO date
  location: string;
  constraints: {
    type: 'time' | 'money' | 'workload' | 'access';
    description: string;
  }[];
  targetRoles: string[];
  completedSkills: string[];
  createdAt: string;
  updatedAt: string;
}
```

### Skills Catalog Schema
```json
{
  "roles": {
    "SWE": {
      "name": "Software Engineer",
      "requiredSkills": ["data-structures", "algorithms", "git", "web-basics"],
      "optionalSkills": ["cloud", "testing", "ci-cd"],
      "sponsors": ["fidelity", "verizon", "toyota"]
    }
  },
  "skills": {
    "data-structures": {
      "name": "Data Structures",
      "category": "technical",
      "resources": [
        {
          "title": "CS50 Data Structures",
          "url": "https://example.com",
          "type": "course",
          "sponsorTag": null
        }
      ]
    }
  }
}
```

### Opportunities Schema
```json
{
  "opportunities": [
    {
      "id": "opp-001",
      "title": "Software Engineering Intern",
      "company": "Fidelity",
      "locationType": "hybrid",
      "roleType": "SWE",
      "requiredSkills": ["python", "git", "data-structures"],
      "preferredSkills": ["react", "sql"],
      "level": "intern",
      "sponsorTag": "fidelity",
      "description": "Build financial tools..."
    }
  ]
}
```

## LLM Integration Strategy

### Service Architecture

The LLM service provides a clean abstraction over OpenAI API calls with structured prompts and response parsing.

```typescript
// services/llm.service.ts
class LLMService {
  async generateRoadmap(profile: StudentProfile): Promise<Roadmap>;
  async chatResponse(
    messages: ChatMessage[],
    context: { profile: StudentProfile; roadmap: Roadmap }
  ): Promise<ChatMessage>;
  async generateInterviewQuestions(role: string, company?: string): Promise<InterviewQuestion[]>;
  async evaluateAnswer(question: string, answer: string): Promise<InterviewAnswer>;
}
```

### Prompt Templates

#### Roadmap Generation Prompt
```
System: You are a career advisor helping students create concrete career roadmaps.

Context:
- Student: {name}
- Major: {major}
- Interests: {interests}
- Skill Level: {skillLevel}
- Graduation: {graduationDate}
- Constraints: {constraints}
- Target Roles: {targetRoles}

Task: Generate a structured 2-4 phase roadmap with specific milestones.

Output Format: JSON matching Roadmap schema
```

#### Chat Copilot Prompt
```
System: You are Career Copilot, an AI assistant helping students navigate their tech career path.

Context:
- Current Roadmap: {roadmap JSON}
- Student Profile: {profile JSON}
- Constraints: {constraints}

Guidelines:
- Reference specific milestones from the roadmap
- Suggest concrete, actionable next steps
- Adjust recommendations based on constraints
- Be encouraging and supportive

User Query: {userMessage}
```

#### Interview Evaluation Prompt
```
System: You are an interview coach evaluating student responses.

Question: {question}
Student Answer: {answer}

Evaluate on:
1. Clarity and structure
2. Technical accuracy
3. Completeness
4. Communication style

Output Format:
{
  "score": 0-100,
  "feedback": "2-3 sentences",
  "improvements": ["specific suggestion 1", "specific suggestion 2"]
}
```

### Fallback Strategy

For demo or offline mode, implement mock responses:

```typescript
class MockLLMService implements LLMService {
  async generateRoadmap(profile: StudentProfile): Promise<Roadmap> {
    // Return pre-generated roadmap based on profile.targetRoles
    return MOCK_ROADMAPS[profile.targetRoles[0]];
  }
  // ... other mock implementations
}
```

## State Management

### Zustand Store Structure

#### User Store
```typescript
interface UserState {
  profile: StudentProfile | null;
  setProfile: (profile: StudentProfile) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  clearProfile: () => void;
}
```

#### Roadmap Store
```typescript
interface RoadmapState {
  roadmap: Roadmap | null;
  loading: boolean;
  error: string | null;
  setRoadmap: (roadmap: Roadmap) => void;
  toggleMilestone: (milestoneId: string) => void;
  addMilestone: (phaseId: string, milestone: Milestone) => void;
  generateRoadmap: (profile: StudentProfile) => Promise<void>;
}
```

#### Chat Store
```typescript
interface ChatState {
  messages: ChatMessage[];
  loading: boolean;
  addMessage: (message: ChatMessage) => void;
  sendMessage: (content: string) => Promise<void>;
  clearHistory: () => void;
}
```

### Storage Persistence

Each store automatically syncs to localStorage:

```typescript
const useUserStore = create(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      // ...
    }),
    {
      name: 'launchpad-user',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```

## Routing Structure

```typescript
const routes = [
  { path: '/', element: <LandingPage /> },
  { path: '/onboarding', element: <OnboardingFlow /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/roadmap', element: <RoadmapView /> },
  { path: '/copilot', element: <ChatInterface /> },
  { path: '/interview', element: <InterviewStudio /> },
  { path: '/opportunities', element: <OpportunityList /> },
  { path: '/portfolio', element: <PortfolioView /> },
  { path: '/analytics', element: <AnalyticsDashboard /> },
];
```

Protected routes require completed onboarding:

```typescript
function ProtectedRoute({ children }) {
  const profile = useUserStore((state) => state.profile);
  if (!profile) return <Navigate to="/onboarding" />;
  return children;
}
```

## Matching and Scoring Logic

### Fit Score Calculation

```typescript
function calculateFitScore(
  student: StudentProfile,
  opportunity: Opportunity
): FitScore {
  const studentSkills = new Set(student.completedSkills);
  const requiredSkills = new Set(opportunity.requiredSkills);
  const preferredSkills = new Set(opportunity.preferredSkills || []);
  
  // Calculate required skills match
  const requiredMatch = Array.from(requiredSkills).filter(
    skill => studentSkills.has(skill)
  ).length;
  const requiredTotal = requiredSkills.size;
  
  // Calculate preferred skills match
  const preferredMatch = Array.from(preferredSkills).filter(
    skill => studentSkills.has(skill)
  ).length;
  const preferredTotal = preferredSkills.size;
  
  // Weighted score: 70% required, 30% preferred
  const requiredScore = (requiredMatch / requiredTotal) * 70;
  const preferredScore = preferredTotal > 0 
    ? (preferredMatch / preferredTotal) * 30 
    : 30; // Full credit if no preferred skills
  
  const totalScore = Math.round(requiredScore + preferredScore);
  
  // Identify missing skills
  const missingRequired = Array.from(requiredSkills).filter(
    skill => !studentSkills.has(skill)
  );
  
  return {
    score: totalScore,
    matchingSkills: Array.from(studentSkills).filter(
      skill => requiredSkills.has(skill) || preferredSkills.has(skill)
    ),
    missingSkills: missingRequired,
  };
}
```

### Opportunity Ranking

```typescript
function rankOpportunities(
  student: StudentProfile,
  opportunities: Opportunity[]
): RankedOpportunity[] {
  return opportunities
    .map(opp => ({
      ...opp,
      fitScore: calculateFitScore(student, opp),
    }))
    .sort((a, b) => b.fitScore.score - a.fitScore.score)
    .slice(0, 10); // Top 10 matches
}
```

## Error Handling

### Error Boundaries

Wrap major sections in error boundaries:

```typescript
class FeatureErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback 
          error={this.state.error}
          resetError={() => this.setState({ hasError: false })}
        />
      );
    }
    return this.props.children;
  }
}
```

### LLM Error Handling

```typescript
async function generateRoadmapWithRetry(
  profile: StudentProfile,
  maxRetries = 2
): Promise<Roadmap> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await llmService.generateRoadmap(profile);
    } catch (error) {
      if (i === maxRetries - 1) {
        // Fall back to template-based roadmap
        return generateTemplateRoadmap(profile);
      }
      await delay(1000 * (i + 1)); // Exponential backoff
    }
  }
}
```

### Storage Error Handling

```typescript
function safeStorageWrite(key: string, value: any): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      // Clear old data or compress
      clearOldSessions();
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
}
```

## Testing Strategy

### Unit Testing

- **Utils and Services**: Test all calculation logic, scoring algorithms, and data transformations
- **Stores**: Test state mutations and side effects
- **Components**: Test rendering logic and user interactions

Tools: Vitest, React Testing Library

```typescript
describe('calculateFitScore', () => {
  it('should return 100% for perfect match', () => {
    const student = {
      completedSkills: ['python', 'git', 'sql']
    };
    const opportunity = {
      requiredSkills: ['python', 'git', 'sql'],
      preferredSkills: []
    };
    const result = calculateFitScore(student, opportunity);
    expect(result.score).toBe(100);
  });
});
```

### Integration Testing

- **User Flows**: Test complete onboarding → roadmap → opportunity flow
- **Storage Persistence**: Verify data survives page reloads
- **LLM Integration**: Test with mocked API responses

### E2E Testing (Optional)

- **Critical Paths**: Onboarding completion, roadmap generation, interview session
- Tools: Playwright or Cypress

### Accessibility Testing

- **Automated**: axe-core integration in tests
- **Manual**: Keyboard navigation, screen reader testing
- **Tools**: jest-axe, pa11y

## Design System

### Color Tokens

```css
:root {
  --color-bg: #FFF8F0;
  --color-text: #000000;
  --color-primary: #F44336;
  --color-secondary: #1565C0;
  --color-accent-1: #FFB74D;
  --color-accent-2: #F06263;
  --color-accent-3: #F4E1C1;
  
  --color-success: #4CAF50;
  --color-warning: #FF9800;
  --color-error: #F44336;
}
```

### Typography

```css
:root {
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.25rem;    /* 20px */
  --font-size-2xl: 1.5rem;    /* 24px */
  --font-size-3xl: 2rem;      /* 32px */
  --font-size-4xl: 2.5rem;    /* 40px */
  
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### Spacing System

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
}
```

### Component Patterns

#### Button Variants
- **Primary**: Bold red background, white text, for main CTAs
- **Secondary**: Blue outline, blue text, for secondary actions
- **Ghost**: Transparent background, text only, for tertiary actions

#### Card Styles
- Rounded corners (12px border-radius)
- Subtle shadow for depth
- White background with optional colored accent border

#### Organic Shapes
- SVG decorative elements (stars, waves, squiggles)
- Positioned absolutely for visual interest
- Use accent colors from palette

## Performance Optimization

### Code Splitting

```typescript
const RoadmapView = lazy(() => import('./components/roadmap/RoadmapView'));
const InterviewStudio = lazy(() => import('./components/interview/InterviewStudio'));
const AnalyticsDashboard = lazy(() => import('./components/analytics/AnalyticsDashboard'));
```

### Memoization

```typescript
const MilestoneCard = memo(({ milestone, onToggle }) => {
  // Component implementation
}, (prevProps, nextProps) => {
  return prevProps.milestone.id === nextProps.milestone.id &&
         prevProps.milestone.status === nextProps.milestone.status;
});
```

### Virtual Scrolling

For long lists (opportunities, analytics), use react-window:

```typescript
<FixedSizeList
  height={600}
  itemCount={opportunities.length}
  itemSize={120}
>
  {({ index, style }) => (
    <OpportunityCard 
      opportunity={opportunities[index]} 
      style={style}
    />
  )}
</FixedSizeList>
```

### Bundle Size

- Target: < 300KB initial bundle (gzipped)
- Lazy load non-critical features
- Tree-shake unused dependencies
- Use lightweight alternatives (Zustand vs Redux, Lucide vs FontAwesome)

## Deployment Considerations

While deployment is handled separately, the build should produce:

1. **Static Assets**: Fully self-contained HTML, CSS, JS
2. **Service Worker** (optional): For offline capability
3. **Environment Variables**: API keys via `.env` (not committed)
4. **Build Command**: `npm run build` produces `dist/` folder
5. **Preview Command**: `npm run preview` for local testing

The application can be deployed to:
- Static hosting (Netlify, Vercel, GitHub Pages)
- CDN distribution
- Local file system (for offline use)

## Security Considerations

### API Key Management

```typescript
// Never commit API keys
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Validate key exists
if (!OPENAI_API_KEY) {
  throw new Error('OpenAI API key not configured');
}
```

### Data Privacy

- All data stays in browser localStorage
- No analytics or tracking by default
- Clear data export/delete functionality
- Inform users about local storage usage

### Input Validation

```typescript
function validateStudentProfile(profile: any): StudentProfile {
  const schema = z.object({
    name: z.string().min(1).max(100),
    major: z.string().min(1),
    interests: z.array(z.string()).min(1),
    // ... other validations
  });
  
  return schema.parse(profile);
}
```

## Accessibility Compliance

### WCAG 2.1 AA Standards

- **Color Contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Focus Indicators**: Visible focus states for all focusable elements
- **ARIA Labels**: Proper labeling for screen readers
- **Semantic HTML**: Use appropriate HTML5 elements

### Implementation

```typescript
<button
  className="btn-primary"
  aria-label="Start your career roadmap"
  onClick={handleStart}
>
  Get Started
</button>

<nav aria-label="Main navigation">
  <ul role="list">
    <li><a href="/roadmap">Roadmap</a></li>
    <li><a href="/copilot">Career Copilot</a></li>
  </ul>
</nav>
```

## Future Extensibility

### Plugin Architecture

Design stores and services to support future extensions:

```typescript
interface RoadmapPlugin {
  name: string;
  enhanceRoadmap: (roadmap: Roadmap) => Roadmap;
}

// Future: Add custom milestone generators, integrations, etc.
```

### Data Export/Import

```typescript
function exportUserData(): string {
  const data = {
    profile: useUserStore.getState().profile,
    roadmap: useRoadmapStore.getState().roadmap,
    interviews: useInterviewStore.getState().sessions,
  };
  return JSON.stringify(data, null, 2);
}

function importUserData(jsonString: string): void {
  const data = JSON.parse(jsonString);
  useUserStore.getState().setProfile(data.profile);
  useRoadmapStore.getState().setRoadmap(data.roadmap);
  // ... restore other state
}
```

### Backend Integration Points

While the MVP is local-only, design with future backend in mind:

```typescript
interface StorageAdapter {
  save(key: string, value: any): Promise<void>;
  load(key: string): Promise<any>;
  delete(key: string): Promise<void>;
}

class LocalStorageAdapter implements StorageAdapter {
  // Current implementation
}

class APIStorageAdapter implements StorageAdapter {
  // Future: sync to backend
}
```
