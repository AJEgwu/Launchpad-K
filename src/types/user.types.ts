import { z } from 'zod';

// Zod Schemas
export const ConstraintSchema = z.object({
  type: z.enum(['time', 'money', 'workload', 'access']),
  description: z.string(),
});

export const StudentProfileSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  major: z.string().min(1),
  interests: z.array(z.string()).min(1),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  graduationDate: z.string(), // ISO date string
  location: z.string(),
  constraints: z.array(ConstraintSchema),
  targetRoles: z.array(z.string()),
  completedSkills: z.array(z.string()).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// TypeScript Types
export type Constraint = z.infer<typeof ConstraintSchema>;
export type StudentProfile = z.infer<typeof StudentProfileSchema>;
