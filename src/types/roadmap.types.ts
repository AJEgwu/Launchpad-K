import { z } from 'zod';

// Zod Schemas
export const ResourceSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  type: z.enum(['course', 'article', 'video', 'book', 'certification', 'tutorial']),
  sponsorTag: z.string().nullable(),
});

export const MilestoneSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  skills: z.array(z.string()),
  projects: z.array(z.string()),
  resources: z.array(ResourceSchema),
  sponsorTags: z.array(z.string()),
  status: z.enum(['not_started', 'in_progress', 'completed']),
});

export const PhaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  order: z.number(),
  milestones: z.array(MilestoneSchema),
});

export const TrackSchema = z.object({
  id: z.string(),
  name: z.string(),
  phases: z.array(PhaseSchema),
});

export const RoadmapSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  tracks: z.array(TrackSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// TypeScript Types
export type Resource = z.infer<typeof ResourceSchema>;
export type Milestone = z.infer<typeof MilestoneSchema>;
export type Phase = z.infer<typeof PhaseSchema>;
export type Track = z.infer<typeof TrackSchema>;
export type Roadmap = z.infer<typeof RoadmapSchema>;
