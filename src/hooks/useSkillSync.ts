import { useEffect } from 'react';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';

/**
 * Custom hook to sync completed milestone skills to user profile
 * Automatically updates completedSkills when milestones are marked as completed
 */
export function useSkillSync() {
  const roadmap = useRoadmapStore((state) => state.roadmap);
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);

  useEffect(() => {
    if (!roadmap || !profile) return;

    // Collect all skills from completed milestones
    const completedSkills = new Set<string>();

    roadmap.tracks.forEach((track) => {
      track.phases.forEach((phase) => {
        phase.milestones.forEach((milestone) => {
          if (milestone.status === 'completed') {
            milestone.skills.forEach((skill) => completedSkills.add(skill));
          }
        });
      });
    });

    // Convert to array and sort
    const completedSkillsArray = Array.from(completedSkills).sort();

    // Only update if the skills have changed
    const currentSkills = profile.completedSkills || [];
    const hasChanged =
      completedSkillsArray.length !== currentSkills.length ||
      completedSkillsArray.some((skill, index) => skill !== currentSkills[index]);

    if (hasChanged) {
      updateProfile({ completedSkills: completedSkillsArray });
    }
  }, [roadmap, profile, updateProfile]);
}
