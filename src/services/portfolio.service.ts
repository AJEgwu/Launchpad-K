import type { StudentProfile, Roadmap, InterviewSession } from '../types';
import type { SkillWithProficiency, ProjectItem } from '../components/portfolio';

export interface RoleReadiness {
  role: string;
  score: number;
  completedMilestones: number;
  totalMilestones: number;
}

export interface PortfolioData {
  skills: SkillWithProficiency[];
  projects: ProjectItem[];
  roleReadiness: RoleReadiness[];
  interviewScores: Record<string, number>;
}

/**
 * Aggregates portfolio data from student profile, roadmap, and interview sessions
 */
export function aggregatePortfolioData(
  profile: StudentProfile,
  roadmap: Roadmap | null,
  sessions: InterviewSession[]
): PortfolioData {
  if (!roadmap) {
    return {
      skills: [],
      projects: [],
      roleReadiness: profile.targetRoles.map((role) => ({
        role,
        score: 0,
        completedMilestones: 0,
        totalMilestones: 0,
      })),
      interviewScores: {},
    };
  }

  // Extract skills from completed milestones
  const skillsMap = new Map<string, SkillWithProficiency>();
  const projectsList: ProjectItem[] = [];
  const roleStats = new Map<string, { completed: number; total: number }>();

  roadmap.tracks.forEach((track) => {
    track.phases.forEach((phase) => {
      phase.milestones.forEach((milestone) => {
        // Count milestones per role (using track name as role)
        const currentStats = roleStats.get(track.name) || { completed: 0, total: 0 };
        currentStats.total += 1;
        if (milestone.status === 'completed') {
          currentStats.completed += 1;
        }
        roleStats.set(track.name, currentStats);

        // Extract skills from completed milestones
        if (milestone.status === 'completed') {
          milestone.skills.forEach((skill) => {
            if (!skillsMap.has(skill)) {
              skillsMap.set(skill, {
                name: skill,
                proficiency: profile.skillLevel,
                source: `Completed in ${phase.name}`,
              });
            }
          });

          // Extract projects from completed milestones
          milestone.projects.forEach((projectName) => {
            projectsList.push({
              name: projectName,
              description: milestone.description,
              skills: milestone.skills,
              phase: phase.name,
              milestoneName: milestone.name,
            });
          });
        }
      });
    });
  });

  // Calculate readiness scores for target roles
  const roleReadiness: RoleReadiness[] = profile.targetRoles.map((role) => {
    const stats = roleStats.get(role) || { completed: 0, total: 1 };
    const completionScore = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

    return {
      role,
      score: Math.round(completionScore),
      completedMilestones: stats.completed,
      totalMilestones: stats.total,
    };
  });

  // Calculate average interview scores by role
  const interviewScores: Record<string, number> = {};
  const roleScoreCounts: Record<string, number> = {};

  sessions.forEach((session) => {
    if (!interviewScores[session.role]) {
      interviewScores[session.role] = session.overallScore;
      roleScoreCounts[session.role] = 1;
    } else {
      // Calculate running average
      interviewScores[session.role] += session.overallScore;
      roleScoreCounts[session.role] += 1;
    }
  });

  // Finalize averages
  Object.keys(interviewScores).forEach((role) => {
    interviewScores[role] = interviewScores[role] / roleScoreCounts[role];
  });

  return {
    skills: Array.from(skillsMap.values()),
    projects: projectsList,
    roleReadiness,
    interviewScores,
  };
}

/**
 * Calculates readiness score for a specific role based on completed milestones
 */
export function calculateRoleReadiness(
  role: string,
  roadmap: Roadmap | null
): RoleReadiness {
  if (!roadmap) {
    return {
      role,
      score: 0,
      completedMilestones: 0,
      totalMilestones: 0,
    };
  }

  let completed = 0;
  let total = 0;

  roadmap.tracks.forEach((track) => {
    if (track.name === role) {
      track.phases.forEach((phase) => {
        phase.milestones.forEach((milestone) => {
          total += 1;
          if (milestone.status === 'completed') {
            completed += 1;
          }
        });
      });
    }
  });

  const score = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    role,
    score,
    completedMilestones: completed,
    totalMilestones: total,
  };
}

/**
 * Extracts all skills from completed milestones
 */
export function extractCompletedSkills(
  roadmap: Roadmap | null,
  skillLevel: 'beginner' | 'intermediate' | 'advanced'
): SkillWithProficiency[] {
  if (!roadmap) return [];

  const skillsMap = new Map<string, SkillWithProficiency>();

  roadmap.tracks.forEach((track) => {
    track.phases.forEach((phase) => {
      phase.milestones.forEach((milestone) => {
        if (milestone.status === 'completed') {
          milestone.skills.forEach((skill) => {
            if (!skillsMap.has(skill)) {
              skillsMap.set(skill, {
                name: skill,
                proficiency: skillLevel,
                source: `Completed in ${phase.name}`,
              });
            }
          });
        }
      });
    });
  });

  return Array.from(skillsMap.values());
}

/**
 * Extracts all projects from completed milestones
 */
export function extractCompletedProjects(roadmap: Roadmap | null): ProjectItem[] {
  if (!roadmap) return [];

  const projectsList: ProjectItem[] = [];

  roadmap.tracks.forEach((track) => {
    track.phases.forEach((phase) => {
      phase.milestones.forEach((milestone) => {
        if (milestone.status === 'completed') {
          milestone.projects.forEach((projectName) => {
            projectsList.push({
              name: projectName,
              description: milestone.description,
              skills: milestone.skills,
              phase: phase.name,
              milestoneName: milestone.name,
            });
          });
        }
      });
    });
  });

  return projectsList;
}

/**
 * Calculates average interview scores by role
 */
export function calculateInterviewScores(
  sessions: InterviewSession[]
): Record<string, number> {
  const interviewScores: Record<string, number> = {};
  const roleScoreCounts: Record<string, number> = {};

  sessions.forEach((session) => {
    if (!interviewScores[session.role]) {
      interviewScores[session.role] = session.overallScore;
      roleScoreCounts[session.role] = 1;
    } else {
      interviewScores[session.role] += session.overallScore;
      roleScoreCounts[session.role] += 1;
    }
  });

  // Calculate averages
  Object.keys(interviewScores).forEach((role) => {
    interviewScores[role] = Math.round(interviewScores[role] / roleScoreCounts[role]);
  });

  return interviewScores;
}
