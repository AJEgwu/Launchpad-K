import { z } from 'zod';

// Zod Schemas
export const OpportunitySchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  locationType: z.enum(['remote', 'hybrid', 'onsite']),
  roleType: z.string(), // e.g., 'SWE', 'Data', 'Cyber', 'PM', 'UX'
  requiredSkills: z.array(z.string()),
  preferredSkills: z.array(z.string()).optional(),
  level: z.enum(['intern', 'entry', 'mid', 'senior']),
  sponsorTag: z.string().nullable(),
  description: z.string(),
});

export const FitScoreSchema = z.object({
  score: z.number().min(0).max(100),
  matchingSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
});

export const RankedOpportunitySchema = OpportunitySchema.extend({
  fitScore: FitScoreSchema,
});

// TypeScript Types
export type Opportunity = z.infer<typeof OpportunitySchema>;
export type FitScore = z.infer<typeof FitScoreSchema>;
export type RankedOpportunity = z.infer<typeof RankedOpportunitySchema>;
