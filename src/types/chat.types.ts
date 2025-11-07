import { z } from 'zod';

// Zod Schemas
export const ActionSchema = z.object({
  type: z.enum(['add_milestone', 'update_milestone', 'remove_milestone', 'adjust_timeline']),
  payload: z.record(z.string(), z.any()),
});

export const ChatMessageMetadataSchema = z.object({
  suggestedActions: z.array(ActionSchema).optional(),
});

export const ChatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.string(),
  metadata: ChatMessageMetadataSchema.optional(),
});

// TypeScript Types
export type Action = z.infer<typeof ActionSchema>;
export type ChatMessageMetadata = z.infer<typeof ChatMessageMetadataSchema>;
export type ChatMessage = z.infer<typeof ChatMessageSchema>;
