import type { StudentProfile } from '../types/user.types';
import type { Roadmap, Milestone, Phase, Track } from '../types/roadmap.types';
import type { ChatMessage } from '../types/chat.types';
import type { InterviewQuestion, InterviewAnswer } from '../types/interview.types';

/**
 * Mock LLM Service for demo/offline mode
 * Provides template-based responses without requiring API calls
 */
export class MockLLMService {
  /**
   * Generate a template-based roadmap based on student profile
   */
  async generateRoadmap(profile: StudentProfile): Promise<Roadmap> {
    const primaryRole = profile.targetRoles[0] || 'Software Engineer';
    const template = this.getRoadmapTemplate(primaryRole, profile);
    
    return {
      id: `roadmap-${Date.now()}`,
      studentId: profile.id,
      tracks: [template],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get roadmap template based on role
   */
  private getRoadmapTemplate(role: string, profile: StudentProfile): Track {
    const roleKey = this.normalizeRole(role);
    const templates: Record<string, () => Track> = {
      swe: () => this.createSWETrack(profile),
      data: () => this.createDataTrack(profile),
      cyber: () => this.createCyberTrack(profile),
      pm: () => this.createPMTrack(profile),
      ux: () => this.createUXTrack(profile),
    };

    const templateFn = templates[roleKey] || templates.swe;
    return templateFn();
  }

  /**
   * Normalize role name to key
   */
  private normalizeRole(role: string): string {
    const normalized = role.toLowerCase();
    if (normalized.includes('software') || normalized.includes('swe') || normalized.includes('developer')) {
      return 'swe';
    }
    if (normalized.includes('data') || normalized.includes('analyst') || normalized.includes('scientist')) {
      return 'data';
    }
    if (normalized.includes('cyber') || normalized.includes('security')) {
      return 'cyber';
    }
    if (normalized.includes('product') || normalized.includes('pm')) {
      return 'pm';
    }
    if (normalized.includes('ux') || normalized.includes('ui') || normalized.includes('design')) {
      return 'ux';
    }
    return 'swe';
  }

  /**
   * Create Software Engineering track
   */
  private createSWETrack(profile: StudentProfile): Track {
    const isAdvanced = profile.skillLevel === 'advanced';

    const phases: Phase[] = [
      {
        id: 'phase-1',
        name: 'Foundation Phase',
        order: 1,
        milestones: [
          {
            id: 'milestone-1-1',
            name: 'Master Programming Fundamentals',
            description: 'Build strong foundation in programming concepts, data structures, and algorithms',
            skills: ['python', 'javascript', 'data-structures', 'algorithms'],
            projects: ['Build a personal portfolio website', 'Create a command-line task manager'],
            resources: [
              {
                title: 'CS50: Introduction to Computer Science',
                url: 'https://cs50.harvard.edu/x/',
                type: 'course',
                sponsorTag: null,
              },
              {
                title: 'freeCodeCamp JavaScript Algorithms',
                url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
                type: 'course',
                sponsorTag: null,
              },
            ],
            sponsorTags: [],
            status: 'not_started',
          },
          {
            id: 'milestone-1-2',
            name: 'Learn Version Control & Collaboration',
            description: 'Master Git and GitHub for code management and team collaboration',
            skills: ['git', 'github', 'collaboration'],
            projects: ['Contribute to an open-source project', 'Create a GitHub portfolio'],
            resources: [
              {
                title: 'Git & GitHub Crash Course',
                url: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
                type: 'video',
                sponsorTag: null,
              },
            ],
            sponsorTags: [],
            status: 'not_started',
          },
        ],
      },
      {
        id: 'phase-2',
        name: 'Development Phase',
        order: 2,
        milestones: [
          {
            id: 'milestone-2-1',
            name: 'Build Full-Stack Web Applications',
            description: 'Learn modern web development with React, Node.js, and databases',
            skills: ['react', 'nodejs', 'sql', 'rest-api'],
            projects: ['Build a full-stack e-commerce site', 'Create a social media dashboard'],
            resources: [
              {
                title: 'The Odin Project - Full Stack JavaScript',
                url: 'https://www.theodinproject.com/paths/full-stack-javascript',
                type: 'course',
                sponsorTag: null,
              },
              {
                title: 'Fidelity Tech Career Resources',
                url: 'https://jobs.fidelity.com/students/',
                type: 'article',
                sponsorTag: 'fidelity',
              },
            ],
            sponsorTags: ['fidelity'],
            status: 'not_started',
          },
          {
            id: 'milestone-2-2',
            name: 'Master Testing & Quality Assurance',
            description: 'Learn to write unit tests, integration tests, and ensure code quality',
            skills: ['testing', 'jest', 'ci-cd'],
            projects: ['Add comprehensive tests to previous projects', 'Set up CI/CD pipeline'],
            resources: [
              {
                title: 'Testing JavaScript with Jest',
                url: 'https://jestjs.io/docs/getting-started',
                type: 'tutorial',
                sponsorTag: null,
              },
            ],
            sponsorTags: [],
            status: 'not_started',
          },
        ],
      },
      {
        id: 'phase-3',
        name: 'Specialization Phase',
        order: 3,
        milestones: [
          {
            id: 'milestone-3-1',
            name: 'Cloud & DevOps Fundamentals',
            description: 'Learn cloud platforms, containerization, and deployment strategies',
            skills: ['aws', 'docker', 'kubernetes', 'devops'],
            projects: ['Deploy applications to AWS', 'Containerize and orchestrate microservices'],
            resources: [
              {
                title: 'AWS Certified Cloud Practitioner',
                url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
                type: 'certification',
                sponsorTag: null,
              },
              {
                title: 'Verizon Cloud Engineering Program',
                url: 'https://www.verizon.com/about/careers/students',
                type: 'article',
                sponsorTag: 'verizon',
              },
            ],
            sponsorTags: ['verizon'],
            status: 'not_started',
          },
          {
            id: 'milestone-3-2',
            name: 'System Design & Architecture',
            description: 'Understand scalable system design and architectural patterns',
            skills: ['system-design', 'architecture', 'scalability'],
            projects: ['Design a scalable chat application', 'Create architecture diagrams for complex systems'],
            resources: [
              {
                title: 'System Design Primer',
                url: 'https://github.com/donnemartin/system-design-primer',
                type: 'tutorial',
                sponsorTag: null,
              },
            ],
            sponsorTags: [],
            status: 'not_started',
          },
        ],
      },
    ];

    // Skip foundation phase for advanced users
    if (isAdvanced) {
      phases.shift();
    }

    return {
      id: 'track-1',
      name: 'Software Engineering Career Track',
      phases,
    };
  }

  /**
   * Create Data Science/Analytics track
   */
  private createDataTrack(_profile: StudentProfile): Track {
    return {
      id: 'track-1',
      name: 'Data Science Career Track',
      phases: [
        {
          id: 'phase-1',
          name: 'Foundation Phase',
          order: 1,
          milestones: [
            {
              id: 'milestone-1-1',
              name: 'Python & Statistics Fundamentals',
              description: 'Master Python programming and statistical analysis basics',
              skills: ['python', 'statistics', 'pandas', 'numpy'],
              projects: ['Analyze a public dataset', 'Build statistical models'],
              resources: [
                {
                  title: 'Python for Data Science',
                  url: 'https://www.coursera.org/learn/python-for-applied-data-science-ai',
                  type: 'course',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-2',
          name: 'Analytics Phase',
          order: 2,
          milestones: [
            {
              id: 'milestone-2-1',
              name: 'Data Visualization & BI Tools',
              description: 'Create compelling visualizations and dashboards',
              skills: ['tableau', 'powerbi', 'matplotlib', 'data-viz'],
              projects: ['Build interactive dashboards', 'Create data storytelling presentations'],
              resources: [
                {
                  title: 'Tableau Desktop Specialist Certification',
                  url: 'https://www.tableau.com/learn/certification/desktop-specialist',
                  type: 'certification',
                  sponsorTag: null,
                },
                {
                  title: 'Fidelity Data Analytics Opportunities',
                  url: 'https://jobs.fidelity.com/data-analytics/',
                  type: 'article',
                  sponsorTag: 'fidelity',
                },
              ],
              sponsorTags: ['fidelity'],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-3',
          name: 'Machine Learning Phase',
          order: 3,
          milestones: [
            {
              id: 'milestone-3-1',
              name: 'Machine Learning Fundamentals',
              description: 'Build and deploy ML models',
              skills: ['machine-learning', 'scikit-learn', 'tensorflow', 'ml-ops'],
              projects: ['Build predictive models', 'Deploy ML model to production'],
              resources: [
                {
                  title: 'Machine Learning Specialization',
                  url: 'https://www.coursera.org/specializations/machine-learning-introduction',
                  type: 'course',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
      ],
    };
  }

  /**
   * Create Cybersecurity track
   */
  private createCyberTrack(_profile: StudentProfile): Track {
    return {
      id: 'track-1',
      name: 'Cybersecurity Career Track',
      phases: [
        {
          id: 'phase-1',
          name: 'Foundation Phase',
          order: 1,
          milestones: [
            {
              id: 'milestone-1-1',
              name: 'Networking & Security Basics',
              description: 'Understand networks, protocols, and basic security concepts',
              skills: ['networking', 'tcp-ip', 'security-fundamentals'],
              projects: ['Set up a home lab', 'Analyze network traffic with Wireshark'],
              resources: [
                {
                  title: 'CompTIA Network+ Certification',
                  url: 'https://www.comptia.org/certifications/network',
                  type: 'certification',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-2',
          name: 'Security Operations Phase',
          order: 2,
          milestones: [
            {
              id: 'milestone-2-1',
              name: 'Security Tools & Threat Detection',
              description: 'Learn to use security tools and identify threats',
              skills: ['siem', 'ids-ips', 'threat-analysis', 'incident-response'],
              projects: ['Set up SIEM system', 'Conduct security assessments'],
              resources: [
                {
                  title: 'CompTIA Security+ Certification',
                  url: 'https://www.comptia.org/certifications/security',
                  type: 'certification',
                  sponsorTag: null,
                },
                {
                  title: 'Verizon Cybersecurity Programs',
                  url: 'https://www.verizon.com/about/careers/cybersecurity',
                  type: 'article',
                  sponsorTag: 'verizon',
                },
              ],
              sponsorTags: ['verizon'],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-3',
          name: 'Advanced Security Phase',
          order: 3,
          milestones: [
            {
              id: 'milestone-3-1',
              name: 'Penetration Testing & Ethical Hacking',
              description: 'Learn offensive security techniques',
              skills: ['penetration-testing', 'ethical-hacking', 'vulnerability-assessment'],
              projects: ['Complete HackTheBox challenges', 'Perform authorized penetration tests'],
              resources: [
                {
                  title: 'Certified Ethical Hacker (CEH)',
                  url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/',
                  type: 'certification',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
      ],
    };
  }

  /**
   * Create Product Management track
   */
  private createPMTrack(_profile: StudentProfile): Track {
    return {
      id: 'track-1',
      name: 'Product Management Career Track',
      phases: [
        {
          id: 'phase-1',
          name: 'Foundation Phase',
          order: 1,
          milestones: [
            {
              id: 'milestone-1-1',
              name: 'Product Management Fundamentals',
              description: 'Learn core PM concepts, frameworks, and methodologies',
              skills: ['product-strategy', 'user-research', 'agile', 'roadmapping'],
              projects: ['Create a product roadmap', 'Conduct user interviews'],
              resources: [
                {
                  title: 'Product Management Fundamentals',
                  url: 'https://www.coursera.org/learn/uva-darden-digital-product-management',
                  type: 'course',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-2',
          name: 'Execution Phase',
          order: 2,
          milestones: [
            {
              id: 'milestone-2-1',
              name: 'Data-Driven Decision Making',
              description: 'Use analytics and metrics to guide product decisions',
              skills: ['analytics', 'sql', 'a-b-testing', 'metrics'],
              projects: ['Define and track product KPIs', 'Design and run A/B tests'],
              resources: [
                {
                  title: 'SQL for Product Managers',
                  url: 'https://mode.com/sql-tutorial/',
                  type: 'tutorial',
                  sponsorTag: null,
                },
                {
                  title: 'PepsiCo Product Innovation Programs',
                  url: 'https://www.pepsicojobs.com/students',
                  type: 'article',
                  sponsorTag: 'pepsico',
                },
              ],
              sponsorTags: ['pepsico'],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-3',
          name: 'Leadership Phase',
          order: 3,
          milestones: [
            {
              id: 'milestone-3-1',
              name: 'Stakeholder Management & Communication',
              description: 'Master cross-functional leadership and communication',
              skills: ['stakeholder-management', 'communication', 'leadership', 'negotiation'],
              projects: ['Lead a cross-functional project', 'Present product strategy to executives'],
              resources: [
                {
                  title: 'Influential Product Manager',
                  url: 'https://www.productschool.com/',
                  type: 'course',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
      ],
    };
  }

  /**
   * Create UX Design track
   */
  private createUXTrack(_profile: StudentProfile): Track {
    return {
      id: 'track-1',
      name: 'UX Design Career Track',
      phases: [
        {
          id: 'phase-1',
          name: 'Foundation Phase',
          order: 1,
          milestones: [
            {
              id: 'milestone-1-1',
              name: 'Design Fundamentals & Tools',
              description: 'Master design principles and industry-standard tools',
              skills: ['figma', 'design-principles', 'typography', 'color-theory'],
              projects: ['Redesign a mobile app', 'Create a design system'],
              resources: [
                {
                  title: 'Google UX Design Certificate',
                  url: 'https://www.coursera.org/professional-certificates/google-ux-design',
                  type: 'certification',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-2',
          name: 'Research Phase',
          order: 2,
          milestones: [
            {
              id: 'milestone-2-1',
              name: 'User Research & Testing',
              description: 'Conduct user research and usability testing',
              skills: ['user-research', 'usability-testing', 'personas', 'journey-mapping'],
              projects: ['Conduct user interviews', 'Run usability tests'],
              resources: [
                {
                  title: 'User Research Methods',
                  url: 'https://www.nngroup.com/articles/',
                  type: 'article',
                  sponsorTag: null,
                },
                {
                  title: 'Toyota Design Thinking Programs',
                  url: 'https://www.toyota.com/usa/careers/students',
                  type: 'article',
                  sponsorTag: 'toyota',
                },
              ],
              sponsorTags: ['toyota'],
              status: 'not_started',
            },
          ],
        },
        {
          id: 'phase-3',
          name: 'Advanced Design Phase',
          order: 3,
          milestones: [
            {
              id: 'milestone-3-1',
              name: 'Interaction Design & Prototyping',
              description: 'Create interactive prototypes and animations',
              skills: ['prototyping', 'interaction-design', 'animation', 'micro-interactions'],
              projects: ['Build high-fidelity prototypes', 'Design animated interactions'],
              resources: [
                {
                  title: 'Advanced Prototyping in Figma',
                  url: 'https://www.figma.com/resources/learn-design/',
                  type: 'tutorial',
                  sponsorTag: null,
                },
              ],
              sponsorTags: [],
              status: 'not_started',
            },
          ],
        },
      ],
    };
  }

  /**
   * Generate chat response with pre-scripted patterns
   */
  async chatResponse(
    messages: ChatMessage[],
    context: { profile: StudentProfile; roadmap: Roadmap }
  ): Promise<ChatMessage> {
    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content.toLowerCase();

    let response = '';

    // Pattern matching for common queries
    if (userQuery.includes('roadmap') || userQuery.includes('plan')) {
      response = this.getRoadmapAdvice(context);
    } else if (userQuery.includes('skill') || userQuery.includes('learn')) {
      response = this.getSkillAdvice(context);
    } else if (userQuery.includes('job') || userQuery.includes('opportunity') || userQuery.includes('career')) {
      response = this.getCareerAdvice(context);
    } else if (userQuery.includes('time') || userQuery.includes('schedule') || userQuery.includes('when')) {
      response = this.getTimelineAdvice(context);
    } else if (userQuery.includes('interview') || userQuery.includes('prepare')) {
      response = this.getInterviewAdvice(context);
    } else if (userQuery.includes('help') || userQuery.includes('stuck') || userQuery.includes('confused')) {
      response = this.getMotivationalAdvice(context);
    } else {
      response = this.getGeneralAdvice(context);
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
    };
  }

  private getRoadmapAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    const completedCount = this.getCompletedMilestoneCount(context.roadmap);
    const totalCount = this.getTotalMilestoneCount(context.roadmap);
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    if (progress === 0) {
      return `Great question! Your roadmap is designed to take you from where you are now to ${context.profile.targetRoles[0]}. I recommend starting with the first milestone in your Foundation Phase. It's structured to build your skills progressively, so each milestone prepares you for the next. Would you like specific advice on getting started with your first milestone?`;
    } else if (progress < 50) {
      return `You're making good progress at ${progress}% complete! Focus on completing your current phase before moving ahead. Each milestone builds on the previous one, so it's important to master the fundamentals. What specific milestone are you working on right now?`;
    } else {
      return `Excellent progress - you're ${progress}% through your roadmap! You're well on your way to becoming a ${context.profile.targetRoles[0]}. Consider starting to apply for internships or entry-level positions while you complete the remaining milestones. Your portfolio is looking strong!`;
    }
  }

  private getSkillAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    const nextMilestone = this.getNextMilestone(context.roadmap);
    if (nextMilestone) {
      const skills = nextMilestone.skills.slice(0, 3).join(', ');
      return `Based on your roadmap, I recommend focusing on these skills next: ${skills}. These are part of your "${nextMilestone.name}" milestone. Start with the learning resources provided, and try to apply each skill in a small project. Hands-on practice is key! Would you like specific resource recommendations?`;
    }
    return `You're doing great with skill development! Keep working through your roadmap milestones systematically. Each one is designed to build the skills employers are looking for in ${context.profile.targetRoles[0]} roles.`;
  }

  private getCareerAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    const completedCount = this.getCompletedMilestoneCount(context.roadmap);
    
    if (completedCount < 2) {
      return `For ${context.profile.targetRoles[0]} roles, focus on building your foundation first. Complete at least 2-3 milestones and create portfolio projects before applying. Companies want to see practical experience. Use your projects to demonstrate your skills!`;
    } else {
      return `You're ready to start exploring opportunities! With ${completedCount} milestones completed, you have solid experience to showcase. Check out the Opportunities section to see roles that match your current skills. Don't wait for 100% - apply when you meet 60-70% of requirements. Your LaunchPad portfolio shows you're committed to learning!`;
    }
  }

  private getTimelineAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    const constraints = context.profile.constraints.map(c => c.type).join(', ');
    return `Given your constraints (${constraints || 'none specified'}) and graduation timeline, I recommend dedicating 5-10 hours per week to your roadmap. Each milestone typically takes 2-4 weeks to complete. Stay consistent rather than cramming - regular practice builds lasting skills. Would you like help adjusting your timeline?`;
  }

  private getInterviewAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    return `Great thinking ahead! For ${context.profile.targetRoles[0]} interviews, focus on: 1) Technical skills from your completed milestones, 2) Projects you can discuss in detail, 3) Behavioral questions using the STAR method. Use the Interview Studio to practice with role-specific questions. The more you practice, the more confident you'll be!`;
  }

  private getMotivationalAdvice(_context: { profile: StudentProfile; roadmap: Roadmap }): string {
    return `I'm here to help! Breaking into tech can feel overwhelming, but you're on the right path. Your roadmap breaks everything down into manageable steps. Focus on one milestone at a time, celebrate small wins, and remember that everyone starts somewhere. What specific challenge are you facing? Let's work through it together.`;
  }

  private getGeneralAdvice(context: { profile: StudentProfile; roadmap: Roadmap }): string {
    const nextMilestone = this.getNextMilestone(context.roadmap);
    if (nextMilestone) {
      return `I'm here to help guide your career journey! Right now, your next milestone is "${nextMilestone.name}". This will help you develop ${nextMilestone.skills.slice(0, 2).join(' and ')} skills. Feel free to ask me about your roadmap, skills to learn, career opportunities, or interview preparation. What would you like to know more about?`;
    }
    return `I'm your Career Copilot, here to help you navigate your path to ${context.profile.targetRoles[0]}! I can answer questions about your roadmap, suggest learning resources, provide career advice, or help you prepare for interviews. What's on your mind?`;
  }

  private getCompletedMilestoneCount(roadmap: Roadmap): number {
    return roadmap.tracks.reduce((sum, track) => 
      sum + track.phases.reduce((pSum, phase) => 
        pSum + phase.milestones.filter(m => m.status === 'completed').length, 0), 0);
  }

  private getTotalMilestoneCount(roadmap: Roadmap): number {
    return roadmap.tracks.reduce((sum, track) => 
      sum + track.phases.reduce((pSum, phase) => pSum + phase.milestones.length, 0), 0);
  }

  private getNextMilestone(roadmap: Roadmap): Milestone | null {
    for (const track of roadmap.tracks) {
      for (const phase of track.phases) {
        const nextMilestone = phase.milestones.find(m => m.status === 'not_started' || m.status === 'in_progress');
        if (nextMilestone) return nextMilestone;
      }
    }
    return null;
  }

  /**
   * Generate static interview questions by role
   */
  async generateInterviewQuestions(role: string, company?: string): Promise<InterviewQuestion[]> {
    const roleKey = this.normalizeRole(role);
    const questionSets: Record<string, InterviewQuestion[]> = {
      swe: [
        { id: 'q1', text: 'Tell me about a challenging technical problem you solved. What was your approach?', category: 'behavioral' },
        { id: 'q2', text: 'Explain the difference between a stack and a queue. When would you use each?', category: 'technical' },
        { id: 'q3', text: 'How do you ensure your code is maintainable and scalable?', category: 'technical' },
        { id: 'q4', text: 'Describe a time when you had to learn a new technology quickly. How did you approach it?', category: 'behavioral' },
        { id: 'q5', text: 'Walk me through how you would design a URL shortener service.', category: 'technical' },
        { id: 'q6', text: 'Tell me about a time you disagreed with a team member. How did you handle it?', category: 'behavioral' },
        { id: 'q7', text: 'What is your debugging process when you encounter a bug in production?', category: 'situational' },
      ],
      data: [
        { id: 'q1', text: 'Explain the difference between supervised and unsupervised learning.', category: 'technical' },
        { id: 'q2', text: 'Tell me about a data analysis project you completed. What insights did you discover?', category: 'behavioral' },
        { id: 'q3', text: 'How would you handle missing data in a dataset?', category: 'technical' },
        { id: 'q4', text: 'Describe a time when your analysis led to a business decision. What was the impact?', category: 'behavioral' },
        { id: 'q5', text: 'What metrics would you track for an e-commerce website?', category: 'situational' },
        { id: 'q6', text: 'Explain A/B testing and when you would use it.', category: 'technical' },
        { id: 'q7', text: 'How do you communicate complex data findings to non-technical stakeholders?', category: 'behavioral' },
      ],
      cyber: [
        { id: 'q1', text: 'Explain the CIA triad in cybersecurity.', category: 'technical' },
        { id: 'q2', text: 'Tell me about a security vulnerability you discovered. How did you address it?', category: 'behavioral' },
        { id: 'q3', text: 'What steps would you take to respond to a suspected data breach?', category: 'situational' },
        { id: 'q4', text: 'Explain the difference between symmetric and asymmetric encryption.', category: 'technical' },
        { id: 'q5', text: 'How do you stay updated on the latest security threats and vulnerabilities?', category: 'behavioral' },
        { id: 'q6', text: 'What is SQL injection and how would you prevent it?', category: 'technical' },
        { id: 'q7', text: 'Describe your approach to conducting a security audit.', category: 'situational' },
      ],
      pm: [
        { id: 'q1', text: 'How do you prioritize features when you have limited resources?', category: 'situational' },
        { id: 'q2', text: 'Tell me about a product you launched. What was your role and what was the outcome?', category: 'behavioral' },
        { id: 'q3', text: 'How would you improve [popular product]?', category: 'technical' },
        { id: 'q4', text: 'Describe a time when you had to make a decision with incomplete information.', category: 'behavioral' },
        { id: 'q5', text: 'How do you measure product success?', category: 'technical' },
        { id: 'q6', text: 'Tell me about a time when stakeholders disagreed on product direction. How did you handle it?', category: 'behavioral' },
        { id: 'q7', text: 'Walk me through how you would launch a new feature.', category: 'situational' },
      ],
      ux: [
        { id: 'q1', text: 'Walk me through your design process from research to final design.', category: 'technical' },
        { id: 'q2', text: 'Tell me about a time when user research changed your design direction.', category: 'behavioral' },
        { id: 'q3', text: 'How would you design a mobile app for elderly users?', category: 'situational' },
        { id: 'q4', text: 'Explain the difference between UX and UI design.', category: 'technical' },
        { id: 'q5', text: 'Describe a time when you had to advocate for the user against business requirements.', category: 'behavioral' },
        { id: 'q6', text: 'How do you handle negative feedback on your designs?', category: 'behavioral' },
        { id: 'q7', text: 'What methods do you use for usability testing?', category: 'technical' },
      ],
    };

    const questions = questionSets[roleKey] || questionSets.swe;
    
    // Add company-specific context if provided
    if (company) {
      questions.unshift({
        id: 'q0',
        text: `Why do you want to work at ${company}?`,
        category: 'behavioral',
      });
    }

    return questions;
  }

  /**
   * Provide mock evaluation scores for interview answers
   */
  async evaluateAnswer(
    _question: string,
    answer: string,
    questionId: string
  ): Promise<InterviewAnswer> {
    // Simple heuristic-based scoring
    const wordCount = answer.trim().split(/\s+/).length;
    const hasExample = /example|instance|time when|situation|experience/i.test(answer);
    const hasStructure = /first|second|third|finally|however|therefore/i.test(answer);
    const isDetailed = wordCount > 50;

    let score = 50; // Base score

    // Adjust score based on answer quality indicators
    if (wordCount < 20) {
      score = 30;
    } else if (wordCount < 50) {
      score = 50;
    } else if (wordCount < 100) {
      score = 70;
    } else {
      score = 80;
    }

    if (hasExample) score += 10;
    if (hasStructure) score += 10;
    if (isDetailed) score += 5;

    // Cap at 100
    score = Math.min(score, 100);

    // Generate feedback based on score
    let feedback = '';
    const improvements: string[] = [];

    if (score >= 80) {
      feedback = 'Excellent answer! You provided a well-structured response with specific examples and clear reasoning. Your communication style is professional and engaging.';
      improvements.push('Consider adding quantifiable results or metrics to strengthen your impact');
      improvements.push('Practice varying your examples to showcase different skills');
    } else if (score >= 60) {
      feedback = 'Good answer with solid content. You demonstrated understanding of the question and provided relevant information. With some refinement, this could be an excellent response.';
      improvements.push('Add more specific examples from your experience');
      improvements.push('Use the STAR method (Situation, Task, Action, Result) to structure your response');
      improvements.push('Include measurable outcomes or results when possible');
    } else {
      feedback = 'Your answer shows potential but needs more development. Focus on providing more detail and specific examples to strengthen your response.';
      improvements.push('Expand your answer with concrete examples from your experience');
      improvements.push('Structure your response with a clear beginning, middle, and end');
      improvements.push('Aim for 75-150 words to provide sufficient detail');
      improvements.push('Practice the STAR method for behavioral questions');
    }

    return {
      questionId,
      text: answer,
      score,
      feedback,
      improvements,
    };
  }
}

// Export singleton instance
export const mockLLMService = new MockLLMService();
