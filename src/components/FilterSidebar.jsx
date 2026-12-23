import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';

/**
 * Filter sidebar component for jobs and candidates
 * @param {Object} props
 * @param {'candidate' | 'recruiter'} props.userType - Type of user
 */
export default function FilterSidebar({ userType }) {
  const [expandedSections, setExpandedSections] = useState(
    new Set(['jobType', 'experience', 'salary'])
  );

  const toggleSection = (section) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const FilterSection = ({ title, children, id }) => {
    const isExpanded = expandedSections.has(id);
    
    return (
      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleSection(id)}
          className="flex items-center justify-between w-full py-2 text-left"
        >
          <span className="font-medium text-gray-900">{title}</span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </button>
        {isExpanded && <div className="mt-2 space-y-2">{children}</div>}
      </div>
    );
  };

  const CheckboxFilter = ({ label, count }) => (
    <label className="flex items-center space-x-2 cursor-pointer">
      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
      <span className="text-sm text-gray-700 flex-1">{label}</span>
      {count && <span className="text-xs text-gray-500">({count})</span>}
    </label>
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Filter className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>

        <div className="space-y-6">
          {userType === 'candidate' && (
            <>
              <FilterSection title="Job Type" id="jobType">
                <CheckboxFilter label="Full-time" count={1247} />
                <CheckboxFilter label="Part-time" count={432} />
                <CheckboxFilter label="Contract" count={289} />
                <CheckboxFilter label="Internship" count={156} />
              </FilterSection>

              <FilterSection title="Experience Level" id="experience">
                <CheckboxFilter label="Entry Level" count={543} />
                <CheckboxFilter label="Mid Level" count={891} />
                <CheckboxFilter label="Senior Level" count={456} />
                <CheckboxFilter label="Executive" count={123} />
              </FilterSection>

              <FilterSection title="Salary Range" id="salary">
                <div className="space-y-3">
                  <CheckboxFilter label="$40,000 - $60,000" count={234} />
                  <CheckboxFilter label="$60,000 - $80,000" count={456} />
                  <CheckboxFilter label="$80,000 - $100,000" count={321} />
                  <CheckboxFilter label="$100,000+" count={189} />
                </div>
              </FilterSection>

              <FilterSection title="Location" id="location">
                <CheckboxFilter label="Remote" count={789} />
                <CheckboxFilter label="New York, NY" count={543} />
                <CheckboxFilter label="San Francisco, CA" count={432} />
                <CheckboxFilter label="Los Angeles, CA" count={321} />
                <CheckboxFilter label="Chicago, IL" count={234} />
              </FilterSection>

              <FilterSection title="Company Size" id="companySize">
                <CheckboxFilter label="Startup (1-50)" count={234} />
                <CheckboxFilter label="Small (51-200)" count={345} />
                <CheckboxFilter label="Medium (201-1000)" count={456} />
                <CheckboxFilter label="Large (1000+)" count={567} />
              </FilterSection>
            </>
          )}

          {userType === 'recruiter' && (
            <>
              <FilterSection title="Candidate Level" id="candidateLevel">
                <CheckboxFilter label="Junior" count={1247} />
                <CheckboxFilter label="Mid-level" count={891} />
                <CheckboxFilter label="Senior" count={456} />
                <CheckboxFilter label="Lead/Principal" count={123} />
              </FilterSection>

              <FilterSection title="Skills" id="skills">
                <CheckboxFilter label="React" count={543} />
                <CheckboxFilter label="Node.js" count={432} />
                <CheckboxFilter label="Python" count={789} />
                <CheckboxFilter label="JavaScript" count={654} />
                <CheckboxFilter label="TypeScript" count={321} />
              </FilterSection>

              <FilterSection title="Availability" id="availability">
                <CheckboxFilter label="Available Now" count={234} />
                <CheckboxFilter label="2 Weeks Notice" count={456} />
                <CheckboxFilter label="1 Month Notice" count={321} />
                <CheckboxFilter label="Not Looking" count={89} />
              </FilterSection>
            </>
          )}
        </div>

        <button className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
          Apply Filters
        </button>
      </div>
    </div>
  );
}