import React, { useMemo, useState } from 'react';
import type { RankedOpportunity } from '../../types';
import { OpportunityCard } from './OpportunityCard';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { Search, Filter } from 'lucide-react';

export interface OpportunityListProps {
  opportunities: RankedOpportunity[];
  loading?: boolean;
  onAddSkillsToRoadmap?: (skills: string[]) => void;
}

export const OpportunityList: React.FC<OpportunityListProps> = ({
  opportunities,
  loading = false,
  onAddSkillsToRoadmap,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [filterSponsor, setFilterSponsor] = useState<string>('all');
  const [hideSponsoredContent, setHideSponsoredContent] = useState(false);

  // Extract unique role types, location types, and sponsors
  const roleTypes = useMemo(() => {
    const types = new Set(opportunities.map((opp) => opp.roleType));
    return Array.from(types).sort();
  }, [opportunities]);

  const locationTypes = useMemo(() => {
    const types = new Set(opportunities.map((opp) => opp.locationType));
    return Array.from(types).sort();
  }, [opportunities]);

  const sponsors = useMemo(() => {
    const sponsorSet = new Set(
      opportunities
        .map((opp) => opp.sponsorTag)
        .filter((tag): tag is string => tag !== null)
    );
    return Array.from(sponsorSet).sort();
  }, [opportunities]);

  const sponsorNames: Record<string, string> = {
    fidelity: 'Fidelity',
    toyota: 'Toyota',
    verizon: 'Verizon',
    mcdonalds: "McDonald's",
    pepsico: 'PepsiCo',
    'american-airlines': 'American Airlines',
  };

  // Filter opportunities based on search and filters
  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((opp) => {
      const matchesSearch =
        searchQuery === '' ||
        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRole = filterRole === 'all' || opp.roleType === filterRole;
      const matchesLocation = filterLocation === 'all' || opp.locationType === filterLocation;
      const matchesSponsor = 
        filterSponsor === 'all' || 
        opp.sponsorTag === filterSponsor;
      
      // Hide sponsored content if toggle is enabled
      const matchesHideSponsored = !hideSponsoredContent || opp.sponsorTag === null;

      return matchesSearch && matchesRole && matchesLocation && matchesSponsor && matchesHideSponsored;
    });
  }, [opportunities, searchQuery, filterRole, filterLocation, filterSponsor, hideSponsoredContent]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-2xl font-bold text-gray-900">
            Opportunities for You
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {filteredOpportunities.length} {filteredOpportunities.length === 1 ? 'match' : 'matches'}
            </span>
            {/* Hide Sponsored Toggle */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideSponsoredContent}
                onChange={(e) => setHideSponsoredContent(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                aria-label="Hide partner-sponsored opportunities"
              />
              <span className="text-sm text-gray-700">Hide Partner Content</span>
            </label>
          </div>
        </div>

        {/* Sponsor Disclaimer */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-900 mb-1">
                About Partner Opportunities
              </h3>
              <p className="text-sm text-blue-800">
                Some opportunities are from our partner companies (Fidelity, Toyota, Verizon, McDonald's, PepsiCo, and American Airlines). 
                These are <strong>suggestions, not requirements</strong>. You're free to explore all opportunities and choose what's best for your career goals. 
                Partner content is clearly labeled and can be filtered or hidden using the controls above.
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Search opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search opportunities"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap gap-3">
            {/* Role Filter */}
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
                aria-label="Filter by role type"
              >
                <option value="all">All Roles</option>
                {roleTypes.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
                aria-label="Filter by location type"
              >
                <option value="all">All Locations</option>
                {locationTypes.map((location) => (
                  <option key={location} value={location}>
                    {location.charAt(0).toUpperCase() + location.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sponsor Filter */}
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={filterSponsor}
                onChange={(e) => setFilterSponsor(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
                aria-label="Filter by sponsor partner"
              >
                <option value="all">All Partners</option>
                {sponsors.map((sponsor) => (
                  <option key={sponsor} value={sponsor}>
                    {sponsorNames[sponsor] || sponsor}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Opportunities Grid */}
      {filteredOpportunities.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            {searchQuery || filterRole !== 'all' || filterLocation !== 'all' || filterSponsor !== 'all'
              ? 'No opportunities match your filters. Try adjusting your search.'
              : 'No opportunities available at the moment.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onAddSkillsToRoadmap={onAddSkillsToRoadmap}
            />
          ))}
        </div>
      )}
    </div>
  );
};
