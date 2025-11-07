import type { StudentProfile } from '../types';
import type { PortfolioData } from '../services/portfolio.service';

export interface PortfolioExportData {
  profile: {
    name: string;
    major: string;
    targetRoles: string[];
    location: string;
    graduationDate: string;
  };
  skills: PortfolioData['skills'];
  projects: PortfolioData['projects'];
  roleReadiness: PortfolioData['roleReadiness'];
  interviewScores: PortfolioData['interviewScores'];
  exportedAt: string;
}

/**
 * Exports portfolio data as a JSON file
 */
export function exportPortfolioAsJSON(
  profile: StudentProfile,
  portfolioData: PortfolioData
): void {
  const exportData: PortfolioExportData = {
    profile: {
      name: profile.name,
      major: profile.major,
      targetRoles: profile.targetRoles,
      location: profile.location,
      graduationDate: profile.graduationDate,
    },
    skills: portfolioData.skills,
    projects: portfolioData.projects,
    roleReadiness: portfolioData.roleReadiness,
    interviewScores: portfolioData.interviewScores,
    exportedAt: new Date().toISOString(),
  };

  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portfolio-${profile.name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Exports portfolio data as a formatted text file
 */
export function exportPortfolioAsText(
  profile: StudentProfile,
  portfolioData: PortfolioData
): void {
  const lines: string[] = [];

  // Header
  lines.push('='.repeat(60));
  lines.push(`PORTFOLIO: ${profile.name.toUpperCase()}`);
  lines.push('='.repeat(60));
  lines.push('');

  // Profile Info
  lines.push('PROFILE INFORMATION');
  lines.push('-'.repeat(60));
  lines.push(`Name: ${profile.name}`);
  lines.push(`Major: ${profile.major}`);
  lines.push(`Location: ${profile.location}`);
  lines.push(`Graduation: ${new Date(profile.graduationDate).toLocaleDateString()}`);
  lines.push(`Target Roles: ${profile.targetRoles.join(', ')}`);
  lines.push('');

  // Role Readiness
  if (portfolioData.roleReadiness.length > 0) {
    lines.push('ROLE READINESS');
    lines.push('-'.repeat(60));
    portfolioData.roleReadiness.forEach((readiness) => {
      lines.push(
        `${readiness.role}: ${readiness.score}% (${readiness.completedMilestones}/${readiness.totalMilestones} milestones)`
      );
    });
    lines.push('');
  }

  // Interview Scores
  if (Object.keys(portfolioData.interviewScores).length > 0) {
    lines.push('INTERVIEW PERFORMANCE');
    lines.push('-'.repeat(60));
    Object.entries(portfolioData.interviewScores).forEach(([role, score]) => {
      lines.push(`${role}: ${Math.round(score)}/100`);
    });
    lines.push('');
  }

  // Skills
  if (portfolioData.skills.length > 0) {
    lines.push('SKILLS');
    lines.push('-'.repeat(60));
    portfolioData.skills.forEach((skill) => {
      lines.push(`• ${skill.name} (${skill.proficiency}) - ${skill.source}`);
    });
    lines.push('');
  }

  // Projects
  if (portfolioData.projects.length > 0) {
    lines.push('PROJECTS');
    lines.push('-'.repeat(60));
    portfolioData.projects.forEach((project, index) => {
      lines.push(`${index + 1}. ${project.name}`);
      lines.push(`   Phase: ${project.phase}`);
      lines.push(`   Description: ${project.description}`);
      lines.push(`   Skills: ${project.skills.join(', ')}`);
      lines.push('');
    });
  }

  // Footer
  lines.push('='.repeat(60));
  lines.push(`Exported: ${new Date().toLocaleString()}`);
  lines.push('='.repeat(60));

  const textContent = lines.join('\n');
  const dataBlob = new Blob([textContent], { type: 'text/plain' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portfolio-${profile.name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Copies portfolio link to clipboard
 * In a real application, this would generate a shareable URL
 */
export async function copyPortfolioLink(): Promise<boolean> {
  try {
    // For now, copy the current URL
    // In production, this would generate a unique shareable link
    await navigator.clipboard.writeText(window.location.href);
    return true;
  } catch (error) {
    console.error('Failed to copy link:', error);
    return false;
  }
}

/**
 * Generates a shareable portfolio URL
 * This is a placeholder for future implementation
 */
export function generateShareableLink(profileId: string): string {
  // In production, this would generate a unique shareable URL
  // For now, return the current URL with a portfolio ID parameter
  const baseUrl = window.location.origin;
  return `${baseUrl}/portfolio/${profileId}`;
}
