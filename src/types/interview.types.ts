import { z } from 'zod';

// Zod Schemas
export const InterviewQuestionSchema = z.object({
  id: z.string(),
  text: z.string(),
  category: z.string(), // e.g., 'technical', 'behavioral', 'situational'
});

export const InterviewAnswerSchema = z.object({
  questionId: z.string(),
  text: z.string(),
  score: z.number().min(0).max(100),
  feedback: z.string(),
  improvements: z.array(z.string()),
});

export const InterviewSessionSchema = z.object({
  id: z.string(),
  role: z.string(),
  company: z.string().optional(),
  questions: z.array(InterviewQuestionSchema),
  answers: z.array(InterviewAnswerSchema),
  overallScore: z.number().min(0).max(100),
  createdAt: z.string(),
});

// TypeScript Types
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;
export type InterviewAnswer = z.infer<typeof InterviewAnswerSchema>;
export type InterviewSession = z.infer<typeof InterviewSessionSchema>;
