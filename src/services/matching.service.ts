import type { StudentProfile, Opportunity, RankedOpportunity } from '../types';
import { calculateFitScore } from '../utils/fit-score';
import opportunitiesData from '../data/opportunities.json';

/**
 * Rank opportunities based on fit score with student profile
 * Returns top 10 matches sorted by score (highest first)
 * 
 * @param student - The student profile to match against
 * @param opportunities - Optional array of opportunities (defaults to all opportunities)
 * @returns Array of ranked opportunities with fit scores, limited to top 10
 */
export function rankOpportunities(
  student: StudentProfile,
  opportunities: Opportunity[] = opportunitiesData.opportunities as Opportunity[]
): RankedOpportunity[] {
  return opportunities
    .map((opportunity) => ({
      ...opportunity,
      fitScore: calculateFitScore(student, opportunity),
    }))
    .sort((a, b) => b.fitScore.score - a.fitScore.score)
    .slice(0, 10); // Limit to top 10 matches
}

/**
 * Get all opportunities from the local dataset
 * 
 * @returns Array of all available opportunities
 */
export function getAllOpportunities(): Opportunity[] {
  return opportunitiesData.opportunities as Opportunity[];
}

/**
 * Get a single opportunity by ID
 * 
 * @param id - The opportunity ID
 * @returns The opportunity or undefined if not found
 */
export function getOpportunityById(id: string): Opportunity | undefined {
  return (opportunitiesData.opportunities as Opportunity[]).find((opp) => opp.id === id);
}

/**
 * Filter opportunities by sponsor tag
 * 
 * @param sponsorTag - The sponsor tag to filter by
 * @returns Array of opportunities matching the sponsor tag
 */
export function getOpportunitiesBySponsor(sponsorTag: string): Opportunity[] {
  return (opportunitiesData.opportunities as Opportunity[]).filter(
    (opp) => opp.sponsorTag === sponsorTag
  );
}

/**
 * Filter opportunities by role type
 * 
 * @param roleType - The role type to filter by (e.g., 'SWE', 'Data', 'Cyber')
 * @returns Array of opportunities matching the role type
 */
export function getOpportunitiesByRole(roleType: string): Opportunity[] {
  return (opportunitiesData.opportunities as Opportunity[]).filter(
    (opp) => opp.roleType === roleType
  );
}
