import type { StudentProfile } from '../types/user.types';
import type { Roadmap } from '../types/roadmap.types';
import { RoadmapSchema } from '../types/roadmap.types';
import type { ChatMessage } from '../types/chat.types';
import type { InterviewQuestion, InterviewAnswer } from '../types/interview.types';

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export class LLMService {
  private apiKey: string;
  private baseURL: string = 'https://api.openai.com/v1';
  private model: string = 'gpt-4o';
  private maxRetries: number = 2;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || import.meta.env.VITE_OPENAI_API_KEY || '';
    if (!this.apiKey) {
      console.warn('OpenAI API key not configured. LLM service will not function.');
    }
  }

  /**
   * Make an API call to OpenAI with retry logic and exponential backoff
   */
  private async callOpenAI(
    messages: OpenAIMessage[],
    temperature: number = 0.7,
    retryCount: number = 0
  ): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured. Please add your API key to use AI features.');
    }

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature,
        }),
      });

      if (!response.ok) {
        // Handle specific error codes
        if (response.status === 401) {
          throw new Error('Invalid API key. Please check your OpenAI API key configuration.');
        } else if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please try again in a moment.');
        } else if (response.status === 500 || response.status === 503) {
          throw new Error('OpenAI service is temporarily unavailable. Please try again later.');
        }
        
        throw new Error(
          `OpenAI API error: ${response.status} ${response.statusText}`
        );
      }

      const data: OpenAIResponse = await response.json();
      const content = data.choices[0]?.message?.content;
      
      if (!content) {
        throw new Error('Empty response from OpenAI API');
      }
      
      return content;
    } catch (error) {
      // Retry with exponential backoff for network errors
      if (retryCount < this.maxRetries) {
        const isNetworkError = error instanceof TypeError || 
                              (error instanceof Error && error.message.includes('fetch'));
        
        if (isNetworkError) {
          const delay = 1000 * Math.pow(2, retryCount);
          console.log(`Retrying OpenAI request in ${delay}ms (attempt ${retryCount + 1}/${this.maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, delay));
          return this.callOpenAI(messages, temperature, retryCount + 1);
        }
      }
      
      // Re-throw the error with context
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Unknown error occurred while calling OpenAI API');
    }
  }

  /**
   * Generate a personalized roadmap based on student profile
   */
  async generateRoadmap(profile: StudentProfile): Promise<Roadmap> {
    const systemPrompt = `You are a career advisor helping students create concrete career roadmaps. Generate a structured roadmap with 2-4 phases, each containing specific milestones.

Each milestone should include:
- A clear name and description
- Relevant skills to develop
- Suggested projects to build
- Learning resources (courses, articles, etc.)
- Sponsor alignment tags when applicable (fidelity, toyota, verizon, mcdonalds, pepsico, american-airlines)

Output ONLY valid JSON matching this exact structure (no markdown, no extra text):
{
  "id": "roadmap-{timestamp}",
  "studentId": "{profile.id}",
  "tracks": [{
    "id": "track-1",
    "name": "Main Career Track",
    "phases": [{
      "id": "phase-1",
      "name": "Foundation Phase",
      "order": 1,
      "milestones": [{
        "id": "milestone-1",
        "name": "Learn Programming Basics",
        "description": "Build foundational programming skills",
        "skills": ["python", "git"],
        "projects": ["Build a calculator app"],
        "resources": [{
          "title": "Python for Beginners",
          "url": "https://example.com",
          "type": "course",
          "sponsorTag": null
        }],
        "sponsorTags": [],
        "status": "not_started"
      }]
    }]
  }],
  "createdAt": "{ISO timestamp}",
  "updatedAt": "{ISO timestamp}"
}`;

    const userPrompt = `Generate a roadmap for this student:

Name: ${profile.name}
Major: ${profile.major}
Interests: ${profile.interests.join(', ')}
Skill Level: ${profile.skillLevel}
Graduation Date: ${profile.graduationDate}
Location: ${profile.location}
Target Roles: ${profile.targetRoles.join(', ')}
Constraints: ${profile.constraints.map(c => `${c.type}: ${c.description}`).join('; ')}

Create a practical, actionable roadmap with 2-4 phases that helps them reach their target roles.`;

    const messages: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    try {
      const response = await this.callOpenAI(messages, 0.7);
      
      // Parse and validate the response
      try {
        const roadmapData = JSON.parse(response);
        return RoadmapSchema.parse(roadmapData);
      } catch (parseError) {
        console.error('Failed to parse roadmap response:', parseError);
        throw new Error('Received invalid roadmap format from AI. Please try again.');
      }
    } catch (error) {
      // Add context to the error
      if (error instanceof Error) {
        throw new Error(`Roadmap generation failed: ${error.message}`);
      }
      throw new Error('Failed to generate roadmap. Please try again.');
    }
  }

  /**
   * Generate a chat response with context about the student's profile and roadmap
   */
  async chatResponse(
    messages: ChatMessage[],
    context: { profile: StudentProfile; roadmap: Roadmap }
  ): Promise<ChatMessage> {
    const systemPrompt = `You are Career Copilot, an AI assistant helping students navigate their tech career path.

Current Student Context:
- Name: ${context.profile.name}
- Target Roles: ${context.profile.targetRoles.join(', ')}
- Skill Level: ${context.profile.skillLevel}
- Completed Skills: ${context.profile.completedSkills.join(', ') || 'None yet'}
- Constraints: ${context.profile.constraints.map(c => `${c.type}: ${c.description}`).join('; ')}

Current Roadmap Summary:
- Total Tracks: ${context.roadmap.tracks.length}
- Total Phases: ${context.roadmap.tracks.reduce((sum, t) => sum + t.phases.length, 0)}
- Total Milestones: ${context.roadmap.tracks.reduce((sum, t) => 
    sum + t.phases.reduce((pSum, p) => pSum + p.milestones.length, 0), 0)}
- Completed Milestones: ${context.roadmap.tracks.reduce((sum, t) => 
    sum + t.phases.reduce((pSum, p) => 
      pSum + p.milestones.filter(m => m.status === 'completed').length, 0), 0)}

Guidelines:
- Reference specific milestones from the roadmap when relevant
- Suggest concrete, actionable next steps
- Adjust recommendations based on constraints
- Be encouraging and supportive
- Keep responses concise and practical
- If suggesting roadmap changes, be specific about what to add/modify`;

    const conversationMessages: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      ...messages.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ];

    try {
      const response = await this.callOpenAI(conversationMessages, 0.8);

      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Chat response failed: ${error.message}`);
      }
      throw new Error('Failed to get chat response. Please try again.');
    }
  }

  /**
   * Generate interview questions for a specific role
   */
  async generateInterviewQuestions(
    role: string,
    company?: string
  ): Promise<InterviewQuestion[]> {
    const systemPrompt = `You are an interview coach generating realistic interview questions.

Generate 5-8 interview questions for a ${role} position${company ? ` at ${company}` : ''}.

Include a mix of:
- Technical questions (2-3)
- Behavioral questions (2-3)
- Situational questions (1-2)

Output ONLY valid JSON array (no markdown, no extra text):
[
  {
    "id": "q1",
    "text": "Tell me about a time when...",
    "category": "behavioral"
  }
]`;

    const messages: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Generate interview questions for ${role}${company ? ` at ${company}` : ''}` },
    ];

    try {
      const response = await this.callOpenAI(messages, 0.7);

      try {
        const questions = JSON.parse(response);
        
        if (!Array.isArray(questions)) {
          throw new Error('Response is not an array');
        }
        
        return questions.map((q: any, index: number) => ({
          id: q.id || `q${index + 1}`,
          text: q.text,
          category: q.category || 'general',
        }));
      } catch (parseError) {
        console.error('Failed to parse interview questions:', parseError);
        throw new Error('Received invalid question format from AI. Please try again.');
      }
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Interview question generation failed: ${error.message}`);
      }
      throw new Error('Failed to generate interview questions. Please try again.');
    }
  }

  /**
   * Evaluate an interview answer and provide feedback
   */
  async evaluateAnswer(
    question: string,
    answer: string,
    questionId: string
  ): Promise<InterviewAnswer> {
    const systemPrompt = `You are an interview coach evaluating student responses.

Evaluate the answer on:
1. Clarity and structure (25 points)
2. Technical accuracy or relevance (25 points)
3. Completeness (25 points)
4. Communication style (25 points)

Provide:
- A score from 0-100
- 2-3 sentences of constructive feedback
- 2-3 specific improvement suggestions

Output ONLY valid JSON (no markdown, no extra text):
{
  "score": 75,
  "feedback": "Your answer demonstrates good understanding...",
  "improvements": [
    "Add more specific examples",
    "Structure your response using the STAR method"
  ]
}`;

    const userPrompt = `Question: ${question}

Student Answer: ${answer}

Evaluate this answer and provide a score and feedback.`;

    const messages: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    try {
      const response = await this.callOpenAI(messages, 0.5);

      try {
        const evaluation = JSON.parse(response);
        
        // Validate evaluation structure
        if (typeof evaluation.score !== 'number' || !evaluation.feedback) {
          throw new Error('Invalid evaluation format');
        }
        
        return {
          questionId,
          text: answer,
          score: Math.min(100, Math.max(0, evaluation.score)), // Clamp score between 0-100
          feedback: evaluation.feedback,
          improvements: Array.isArray(evaluation.improvements) ? evaluation.improvements : [],
        };
      } catch (parseError) {
        console.error('Failed to parse evaluation response:', parseError);
        throw new Error('Received invalid evaluation format from AI. Please try again.');
      }
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Answer evaluation failed: ${error.message}`);
      }
      throw new Error('Failed to evaluate answer. Please try again.');
    }
  }
}

// Export singleton instance
export const llmService = new LLMService();
