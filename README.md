# LaunchPad - AI-Powered Career Operating System

LaunchPad is an AI-powered career operating system designed to help students navigate their path into tech and adjacent careers. The system provides personalized, semester-by-semester roadmaps, skill-building guidance, opportunity matching, and interview preparation.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: TailwindCSS 4 with custom design tokens
- **State Management**: Zustand
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Storage**: Browser localStorage/IndexedDB

## Project Structure

```
src/
├── components/          # React components
│   ├── onboarding/     # Student onboarding flow
│   ├── roadmap/        # Career roadmap display
│   ├── copilot/        # AI chatbot interface
│   ├── interview/      # Interview practice studio
│   ├── portfolio/      # Student portfolio view
│   ├── opportunities/  # Job/internship matching
│   ├── analytics/      # Analytics dashboard
│   └── shared/         # Reusable UI components
├── services/           # Business logic and API services
├── stores/             # Zustand state stores
├── types/              # TypeScript type definitions
├── data/               # Static data catalogs
├── utils/              # Utility functions
└── index.css           # Global styles and design tokens
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Design System

The application uses a custom design system with the following tokens:

### Colors
- Background: `#FFF8F0`
- Primary: `#F44336` (Red)
- Secondary: `#1565C0` (Blue)
- Accent colors for visual interest

### Typography
- Font Family: Inter
- Base Size: 16px
- Scale: xs (12px) to 4xl (40px)

### Spacing
- Scale: 1 (4px) to 16 (64px)

### Components
- Button variants: primary, secondary, ghost
- Card styles with rounded corners and shadows
- Focus states for accessibility

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
import { Component } from '@/components/Component'
import { useStore } from '@/stores/useStore'
import { Service } from '@/services/Service'
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
