import type { StudentProfile, Opportunity, FitScore } from '../types';

/**
 * Calculate fit score between a student profile and an opportunity
 * Uses weighted scoring: 70% required skills, 30% preferred skills
 * 
 * @param student - The student profile with completed skills
 * @param opportunity - The opportunity with required and preferred skills
 * @returns FitScore object with score, matching skills, and missing skills
 */
export function calculateFitScore(
  student: StudentProfile,
  opportunity: Opportunity
): FitScore {
  const studentSkills = new Set(student.completedSkills || []);
  const requiredSkills = new Set(opportunity.requiredSkills);
  const preferredSkills = new Set(opportunity.preferredSkills || []);

  // Calculate required skills match
  const requiredMatch = Array.from(requiredSkills).filter((skill) =>
    studentSkills.has(skill)
  ).length;
  const requiredTotal = requiredSkills.size;

  // Calculate preferred skills match
  const preferredMatch = Array.from(preferredSkills).filter((skill) =>
    studentSkills.has(skill)
  ).length;
  const preferredTotal = preferredSkills.size;

  // Weighted score: 70% required, 30% preferred
  const requiredScore = requiredTotal > 0 ? (requiredMatch / requiredTotal) * 70 : 0;
  const preferredScore =
    preferredTotal > 0 ? (preferredMatch / preferredTotal) * 30 : 30; // Full credit if no preferred skills

  const totalScore = Math.round(requiredScore + preferredScore);

  // Identify matching skills (both required and preferred)
  const matchingSkills = Array.from(studentSkills).filter(
    (skill) => requiredSkills.has(skill) || preferredSkills.has(skill)
  );

  // Identify missing required skills
  const missingSkills = Array.from(requiredSkills).filter(
    (skill) => !studentSkills.has(skill)
  );

  return {
    score: totalScore,
    matchingSkills,
    missingSkills,
  };
}
