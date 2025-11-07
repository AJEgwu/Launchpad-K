import skillsCatalog from '../data/skills-catalog.json';
import type { Resource } from '../types';

export interface SkillInfo {
  id: string;
  name: string;
  category: string;
  description: string;
  resources: Resource[];
}

export interface RoleInfo {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
  optionalSkills: string[];
  sponsors: string[];
}

/**
 * Get resources for a specific skill from the catalog
 * @param skillId - The skill identifier (e.g., 'data-structures')
 * @param sponsorFilter - Optional sponsor tag to filter resources (e.g., 'fidelity')
 * @returns Array of resources for the skill
 */
export function getResourcesForSkill(
  skillId: string,
  sponsorFilter?: string | null
): Resource[] {
  const skill = skillsCatalog.skills[skillId as keyof typeof skillsCatalog.skills];
  
  if (!skill || !skill.resources) {
    return [];
  }

  let resources = skill.resources as Resource[];

  // Filter by sponsor if specified
  if (sponsorFilter) {
    resources = resources.filter(
      (resource) => resource.sponsorTag === sponsorFilter || resource.sponsorTag === null
    );
  }

  return resources;
}

/**
 * Get detailed information about a skill
 * @param skillId - The skill identifier
 * @returns Skill information including name, description, and resources
 */
export function getSkillInfo(skillId: string): SkillInfo | null {
  const skill = skillsCatalog.skills[skillId as keyof typeof skillsCatalog.skills];
  
  if (!skill) {
    return null;
  }

  return {
    id: skillId,
    name: skill.name,
    category: skill.category,
    description: skill.description,
    resources: skill.resources as Resource[],
  };
}

/**
 * Get information about a specific role
 * @param roleId - The role identifier (e.g., 'SWE', 'Data')
 * @returns Role information including skills and sponsors
 */
export function getRoleInfo(roleId: string): RoleInfo | null {
  const role = skillsCatalog.roles[roleId as keyof typeof skillsCatalog.roles];
  
  if (!role) {
    return null;
  }

  return {
    id: roleId,
    name: role.name,
    description: role.description,
    requiredSkills: role.requiredSkills,
    optionalSkills: role.optionalSkills,
    sponsors: role.sponsors,
  };
}

/**
 * Get all skills for a specific role
 * @param roleId - The role identifier
 * @param includeOptional - Whether to include optional skills (default: true)
 * @returns Array of skill IDs
 */
export function getSkillsForRole(
  roleId: string,
  includeOptional: boolean = true
): string[] {
  const role = skillsCatalog.roles[roleId as keyof typeof skillsCatalog.roles];
  
  if (!role) {
    return [];
  }

  const skills = [...role.requiredSkills];
  
  if (includeOptional && role.optionalSkills) {
    skills.push(...role.optionalSkills);
  }

  return skills;
}

/**
 * Get resources for multiple skills
 * @param skillIds - Array of skill identifiers
 * @param sponsorFilter - Optional sponsor tag to filter resources
 * @param limit - Maximum number of resources per skill (default: 5)
 * @returns Map of skill IDs to their resources
 */
export function getResourcesForSkills(
  skillIds: string[],
  sponsorFilter?: string | null,
  limit: number = 5
): Map<string, Resource[]> {
  const resourcesMap = new Map<string, Resource[]>();

  skillIds.forEach((skillId) => {
    const resources = getResourcesForSkill(skillId, sponsorFilter);
    resourcesMap.set(skillId, resources.slice(0, limit));
  });

  return resourcesMap;
}

/**
 * Get sponsor-aligned resources across multiple skills
 * @param skillIds - Array of skill identifiers
 * @param sponsorTag - Sponsor tag to filter by
 * @returns Array of resources with sponsor alignment
 */
export function getSponsorAlignedResources(
  skillIds: string[],
  sponsorTag: string
): Array<{ skillId: string; skillName: string; resource: Resource }> {
  const sponsorResources: Array<{
    skillId: string;
    skillName: string;
    resource: Resource;
  }> = [];

  skillIds.forEach((skillId) => {
    const skill = skillsCatalog.skills[skillId as keyof typeof skillsCatalog.skills];
    if (!skill) return;

    const resources = skill.resources as Resource[];
    const sponsorFilteredResources = resources.filter(
      (resource) => resource.sponsorTag === sponsorTag
    );

    sponsorFilteredResources.forEach((resource) => {
      sponsorResources.push({
        skillId,
        skillName: skill.name,
        resource,
      });
    });
  });

  return sponsorResources;
}

/**
 * Get all available roles
 * @returns Array of role information
 */
export function getAllRoles(): RoleInfo[] {
  return Object.keys(skillsCatalog.roles).map((roleId) => {
    const role = skillsCatalog.roles[roleId as keyof typeof skillsCatalog.roles];
    return {
      id: roleId,
      name: role.name,
      description: role.description,
      requiredSkills: role.requiredSkills,
      optionalSkills: role.optionalSkills,
      sponsors: role.sponsors,
    };
  });
}

/**
 * Search skills by name or description
 * @param query - Search query string
 * @returns Array of matching skill information
 */
export function searchSkills(query: string): SkillInfo[] {
  const lowerQuery = query.toLowerCase();
  const matchingSkills: SkillInfo[] = [];

  Object.keys(skillsCatalog.skills).forEach((skillId) => {
    const skill = skillsCatalog.skills[skillId as keyof typeof skillsCatalog.skills];
    
    if (
      skill.name.toLowerCase().includes(lowerQuery) ||
      skill.description.toLowerCase().includes(lowerQuery)
    ) {
      matchingSkills.push({
        id: skillId,
        name: skill.name,
        category: skill.category,
        description: skill.description,
        resources: skill.resources as Resource[],
      });
    }
  });

  return matchingSkills;
}
