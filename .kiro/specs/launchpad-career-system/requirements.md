# Requirements Document

## Introduction

LaunchPad is an AI-powered career operating system designed to help students, particularly those in under-resourced communities, navigate their path into tech and adjacent careers. The system provides personalized, semester-by-semester roadmaps, skill-building guidance, opportunity matching, and interview preparation - all running locally in the browser without requiring a networked backend.

## Glossary

- **LaunchPad System**: The complete client-side web application that provides career guidance and planning
- **Student User**: The primary user - students from HBCUs, community colleges, high schools, and universities
- **Roadmap**: A structured, phase-by-phase career plan with milestones, skills, and projects
- **Career Copilot**: The AI-powered chatbot interface for interactive guidance
- **Interview Studio**: The practice interview feature with AI-generated questions and feedback
- **Portfolio View**: The shareable summary of a student's skills, projects, and readiness
- **Sponsor**: Corporate partners (McDonald's, PepsiCo, American Airlines, Fidelity, Toyota, Verizon) providing opportunities
- **Local Storage**: Browser-based persistence mechanisms (localStorage, IndexedDB) for data
- **LLM**: Large Language Model (GPT-5 or equivalent) used for AI reasoning
- **Fit Score**: A calculated percentage showing how well a student matches an opportunity

## Requirements

### Requirement 1: Student Onboarding

**User Story:** As a student, I want to quickly provide my background and goals, so that the system can generate a personalized career roadmap.

#### Acceptance Criteria

1. WHEN a Student User first opens LaunchPad System, THE LaunchPad System SHALL display an onboarding interface with 5-7 questions
2. THE LaunchPad System SHALL collect the following data points: major or area of study, career interests, current skill level, graduation timeline, location or region, key constraints, and desired roles
3. WHEN a Student User selects "I am not sure" for desired roles, THE LaunchPad System SHALL propose role options based on other inputs
4. WHEN a Student User completes the onboarding questions, THE LaunchPad System SHALL persist all responses to Local Storage
5. THE LaunchPad System SHALL complete the onboarding flow within 3 minutes of user interaction time

### Requirement 2: AI Roadmap Generation

**User Story:** As a student, I want to receive a concrete, step-by-step career plan, so that I know exactly what to do each semester to reach my goals.

#### Acceptance Criteria

1. WHEN a Student User completes onboarding, THE LaunchPad System SHALL generate a structured Roadmap using LLM reasoning
2. THE Roadmap SHALL include 2-4 phases with specific milestones for each phase
3. WHEN generating a Roadmap, THE LaunchPad System SHALL include for each milestone: name, description, recommended skills, suggested projects, relevant programs, and sponsor alignment tags
4. THE LaunchPad System SHALL render the Roadmap in a visual timeline or column layout with completion status indicators
5. WHEN a Student User marks a milestone as complete, THE LaunchPad System SHALL persist the status change to Local Storage

### Requirement 3: Skill and Certification Mapping

**User Story:** As a student, I want to see what specific skills and certifications I need for my target role, so that I can focus my learning efforts effectively.

#### Acceptance Criteria

1. THE LaunchPad System SHALL maintain a local JSON catalog mapping roles to required skills
2. THE LaunchPad System SHALL maintain a local JSON catalog mapping skills to recommended resources and certifications
3. WHEN a Student User views a milestone in their Roadmap, THE LaunchPad System SHALL display 3-5 relevant learning resources
4. THE LaunchPad System SHALL highlight resources aligned with Sponsor organizations using visual flags
5. WHEN a Student User selects a target role, THE LaunchPad System SHALL display key skills and suggested learning items from the local catalog

### Requirement 4: Opportunity Matching

**User Story:** As a student, I want to see how well I match with available opportunities and what skills I'm missing, so that I can prioritize my development and apply strategically.

#### Acceptance Criteria

1. THE LaunchPad System SHALL maintain a local dataset of mock opportunities with title, company, location type, role type, required skills, level, and sponsor tag
2. WHEN displaying an opportunity to a Student User, THE LaunchPad System SHALL calculate a Fit Score based on overlap between student profile and opportunity requirements
3. THE LaunchPad System SHALL display the Fit Score as a percentage with matching skills highlighted
4. WHEN a Student User has missing skills for an opportunity, THE LaunchPad System SHALL display those skills with an action to add them to the Roadmap
5. THE LaunchPad System SHALL display at least 2-3 relevant opportunities for any valid student profile

### Requirement 5: Career Copilot Chatbot

**User Story:** As a student, I want to ask questions and get personalized advice about my career plan, so that I can make informed decisions and adjust my path as needed.

#### Acceptance Criteria

1. THE LaunchPad System SHALL provide a Career Copilot chat interface accessible from the main navigation
2. WHEN a Student User sends a message to Career Copilot, THE LaunchPad System SHALL include current student profile, Roadmap JSON, and constraints as context in the LLM call
3. THE Career Copilot SHALL respond to queries about role differences, timeline adjustments, and focus recommendations
4. WHEN Career Copilot suggests changes to the Roadmap, THE LaunchPad System SHALL update the local Roadmap state
5. THE LaunchPad System SHALL persist chat history to Local Storage for the current session

### Requirement 6: Interview Practice

**User Story:** As a student, I want to practice answering interview questions for my target role and receive feedback, so that I can improve my interview performance.

#### Acceptance Criteria

1. THE LaunchPad System SHALL provide an Interview Studio interface where Student Users can select a target role
2. WHEN a Student User selects a role in Interview Studio, THE LaunchPad System SHALL generate 5-8 tailored interview questions using LLM
3. THE LaunchPad System SHALL provide a text input area for Student Users to submit answers to interview questions
4. WHEN a Student User submits an answer, THE LaunchPad System SHALL evaluate the answer using LLM and return a score from 0-100 with focused feedback
5. THE LaunchPad System SHALL persist interview session scores and feedback to Local Storage

### Requirement 7: Portfolio Generation

**User Story:** As a student, I want to generate a shareable portfolio that showcases my skills and progress, so that I can demonstrate my readiness to potential employers.

#### Acceptance Criteria

1. THE LaunchPad System SHALL auto-generate Portfolio View content from completed milestones, tagged skills, projects, and Interview Studio scores
2. THE Portfolio View SHALL display student name, target roles, skill list with proficiency levels, and project descriptions
3. THE LaunchPad System SHALL calculate a readiness score for each target role based on completed milestones and skills
4. WHEN a Student User completes a milestone or interview session, THE LaunchPad System SHALL update the Portfolio View automatically
5. THE Portfolio View SHALL be accessible via a dedicated route or page in the application

### Requirement 8: Analytics Dashboard

**User Story:** As an institutional stakeholder, I want to see aggregated insights about student engagement and skill gaps, so that I can understand program impact and areas for improvement.

#### Acceptance Criteria

1. THE LaunchPad System SHALL provide an Analytics View using simulated multi-student data
2. THE Analytics View SHALL display the most popular target roles among students
3. THE Analytics View SHALL display the most common missing skills across students
4. THE Analytics View SHALL display engagement statistics with sponsor-tagged interactions
5. THE Analytics View SHALL render at least one chart visualization for role popularity

### Requirement 9: Local Data Persistence

**User Story:** As a student, I want my progress and data to be saved automatically, so that I can close the app and return later without losing my work.

#### Acceptance Criteria

1. THE LaunchPad System SHALL persist all student profile data to Local Storage after onboarding
2. THE LaunchPad System SHALL persist Roadmap state and milestone completion status to Local Storage after each update
3. THE LaunchPad System SHALL persist interview session results to Local Storage after each session
4. WHEN a Student User reopens LaunchPad System, THE LaunchPad System SHALL restore all previously saved data from Local Storage
5. THE LaunchPad System SHALL function entirely without network connectivity after initial load

### Requirement 10: Sponsor Alignment

**User Story:** As a student, I want to see which learning paths and opportunities are aligned with sponsor companies, so that I can explore relevant career options with established partners.

#### Acceptance Criteria

1. THE LaunchPad System SHALL tag learning resources and opportunities with Sponsor identifiers (McDonald's, PepsiCo, American Airlines, Fidelity, Toyota, Verizon)
2. WHEN displaying sponsor-aligned content, THE LaunchPad System SHALL label it clearly as "Sponsored" or "Partner track"
3. THE LaunchPad System SHALL present sponsor-aligned options as suggestions without forcing selection
4. THE LaunchPad System SHALL map each Sponsor to relevant career tracks in the local dataset
5. WHEN a Student User views opportunities, THE LaunchPad System SHALL display sponsor affiliation alongside other opportunity details

### Requirement 11: Accessibility and Usability

**User Story:** As a student with accessibility needs or limited bandwidth, I want the application to be easy to use and performant, so that I can access career guidance regardless of my circumstances.

#### Acceptance Criteria

1. THE LaunchPad System SHALL use high-contrast colors for all call-to-action elements
2. THE LaunchPad System SHALL support full keyboard navigation for all interactive elements
3. THE LaunchPad System SHALL use readable typography with minimum 16px font size for body text
4. THE LaunchPad System SHALL minimize asset sizes to support low-bandwidth environments
5. THE LaunchPad System SHALL provide clear visual feedback for all user actions within 200 milliseconds

### Requirement 12: Explainability and Transparency

**User Story:** As a student, I want to understand why the system recommends certain roles, resources, or opportunities, so that I can trust the guidance and make informed decisions.

#### Acceptance Criteria

1. WHEN displaying a recommendation, THE LaunchPad System SHALL show the reasoning behind the recommendation
2. THE LaunchPad System SHALL allow Student Users to view and edit their input data at any time
3. WHEN a Student User edits their profile data, THE LaunchPad System SHALL offer to regenerate the Roadmap
4. THE LaunchPad System SHALL display which student attributes contributed to each Fit Score calculation
5. THE LaunchPad System SHALL include explanatory text indicating that recommendations are suggestions, not guarantees
