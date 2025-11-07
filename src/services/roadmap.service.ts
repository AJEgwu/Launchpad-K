import type { StudentProfile } from '../types/user.types';
import type { Roadmap } from '../types/roadmap.types';
import { RoadmapSchema } from '../types/roadmap.types';
import { llmService } from './llm.service';
import { mockLLMService } from './mock-llm.service';

/**
 * Roadmap Service
 * Handles roadmap generation with LLM integration and fallback to template-based generation
 */

/**
 * Generate a roadmap for a student profile
 * Attempts to use LLM service first, falls back to mock service on error
 */
export async function generateRoadmap(profile: StudentProfile): Promise<Roadmap> {
  try {
    // Try LLM service first
    const roadmap = await llmService.generateRoadmap(profile);
    
    // Validate the response against schema
    const validatedRoadmap = RoadmapSchema.parse(roadmap);
    
    return validatedRoadmap;
  } catch (error) {
    console.warn('LLM roadmap generation failed, falling back to template-based generation:', error);
    
    // Fallback to template-based generation
    try {
      const roadmap = await mockLLMService.generateRoadmap(profile);
      
      // Validate the fallback response
      const validatedRoadmap = RoadmapSchema.parse(roadmap);
      
      return validatedRoadmap;
    } catch (fallbackError) {
      console.error('Template-based roadmap generation failed:', fallbackError);
      throw new Error('Failed to generate roadmap. Please try again.');
    }
  }
}

/**
 * Regenerate a roadmap for an existing profile
 * Useful when profile is updated and user wants a fresh roadmap
 */
export async function regenerateRoadmap(profile: StudentProfile): Promise<Roadmap> {
  return generateRoadmap(profile);
}

/**
 * Calculate completion percentage for a roadmap
 */
export function calculateRoadmapProgress(roadmap: Roadmap): number {
  let totalMilestones = 0;
  let completedMilestones = 0;

  roadmap.tracks.forEach(track => {
    track.phases.forEach(phase => {
      phase.milestones.forEach(milestone => {
        totalMilestones++;
        if (milestone.status === 'completed') {
          completedMilestones++;
        }
      });
    });
  });

  if (totalMilestones === 0) return 0;
  
  return Math.round((completedMilestones / totalMilestones) * 100);
}

/**
 * Get all skills from a roadmap
 */
export function extractSkillsFromRoadmap(roadmap: Roadmap): string[] {
  const skillsSet = new Set<string>();

  roadmap.tracks.forEach(track => {
    track.phases.forEach(phase => {
      phase.milestones.forEach(milestone => {
        milestone.skills.forEach(skill => skillsSet.add(skill));
      });
    });
  });

  return Array.from(skillsSet);
}

/**
 * Get completed skills from a roadmap
 */
export function extractCompletedSkills(roadmap: Roadmap): string[] {
  const skillsSet = new Set<string>();

  roadmap.tracks.forEach(track => {
    track.phases.forEach(phase => {
      phase.milestones.forEach(milestone => {
        if (milestone.status === 'completed') {
          milestone.skills.forEach(skill => skillsSet.add(skill));
        }
      });
    });
  });

  return Array.from(skillsSet);
}
