import analyticsData from '../data/mock-analytics.json';

export interface AnalyticsSummary {
  totalStudents: number;
  activeStudents: number;
  completedRoadmaps: number;
  averageCompletionRate: number;
  lastUpdated: string;
}

export interface RolePopularity {
  role: string;
  roleName: string;
  count: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

export interface SkillGap {
  skill: string;
  skillName: string;
  missingCount: number;
  percentage: number;
  relatedRoles: string[];
  priority: 'high' | 'medium' | 'low';
}

export interface EngagementMetrics {
  averageSessionsPerStudent: number;
  averageMilestonesCompleted: number;
  chatInteractions: number;
  interviewSessionsCompleted: number;
  portfolioViews: number;
  opportunityApplications: number;
}

export interface SponsorEngagement {
  sponsor: string;
  sponsorName: string;
  interactions: number;
  opportunityViews: number;
  resourceClicks: number;
  topRoles: string[];
}

export interface AnalyticsData {
  summary: AnalyticsSummary;
  rolePopularity: RolePopularity[];
  skillGaps: SkillGap[];
  engagementMetrics: EngagementMetrics;
  sponsorEngagement: SponsorEngagement[];
}

class AnalyticsService {
  /**
   * Load analytics data from JSON file
   */
  getAnalyticsData(): AnalyticsData {
    return {
      summary: analyticsData.summary,
      rolePopularity: analyticsData.rolePopularity as RolePopularity[],
      skillGaps: analyticsData.skillGaps as SkillGap[],
      engagementMetrics: analyticsData.engagementMetrics,
      sponsorEngagement: analyticsData.sponsorEngagement as SponsorEngagement[],
    };
  }

  /**
   * Calculate role popularity percentages
   * (Already calculated in mock data, but this shows how it would be done)
   */
  calculateRolePopularity(roles: RolePopularity[]): RolePopularity[] {
    const total = roles.reduce((sum, role) => sum + role.count, 0);
    
    return roles.map(role => ({
      ...role,
      percentage: total > 0 ? Math.round((role.count / total) * 1000) / 10 : 0,
    }));
  }

  /**
   * Get top N skill gaps
   */
  getTopSkillGaps(limit: number = 10): SkillGap[] {
    return (analyticsData.skillGaps as SkillGap[])
      .sort((a, b) => b.missingCount - a.missingCount)
      .slice(0, limit);
  }

  /**
   * Get skill gaps by priority
   */
  getSkillGapsByPriority(priority: 'high' | 'medium' | 'low'): SkillGap[] {
    return (analyticsData.skillGaps as SkillGap[]).filter(gap => gap.priority === priority);
  }

  /**
   * Format data for chart rendering
   */
  formatRolePopularityForChart(): Array<{ name: string; value: number; percentage: number }> {
    return analyticsData.rolePopularity.map(role => ({
      name: role.roleName,
      value: role.count,
      percentage: role.percentage,
    }));
  }

  /**
   * Format skill gaps for chart rendering
   */
  formatSkillGapsForChart(limit: number = 10): Array<{ name: string; count: number; percentage: number }> {
    return this.getTopSkillGaps(limit).map(gap => ({
      name: gap.skillName,
      count: gap.missingCount,
      percentage: gap.percentage,
    }));
  }

  /**
   * Get engagement statistics summary
   */
  getEngagementSummary(): EngagementMetrics {
    return analyticsData.engagementMetrics;
  }

  /**
   * Get sponsor engagement data
   */
  getSponsorEngagement(): SponsorEngagement[] {
    return analyticsData.sponsorEngagement;
  }

  /**
   * Aggregate skill gaps across students
   * (Mock implementation - in real app would aggregate from individual student data)
   */
  aggregateSkillGaps(): SkillGap[] {
    return analyticsData.skillGaps as SkillGap[];
  }
}

export const analyticsService = new AnalyticsService();
