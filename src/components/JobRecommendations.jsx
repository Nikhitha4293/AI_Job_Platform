import React from 'react';
import { Target, TrendingUp, Star, MapPin, Clock, DollarSign } from 'lucide-react';

/**
 * Job recommendations component with AI matching
 * @param {Object} props
 * @param {Array} props.jobs - Array of job objects
 * @param {Array} props.userSkills - User's skills from resume
 * @param {Function} props.onApply - Apply callback function
 */
export default function JobRecommendations({ jobs, userSkills, onApply }) {
  const calculateMatchScore = (job, skills) => {
    if (!skills.length) return 0;
    
    const matchingSkills = job.skills.filter(skill => 
      skills.some(userSkill => 
        userSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(userSkill.toLowerCase())
      )
    );
    
    return Math.round((matchingSkills.length / job.skills.length) * 100);
  };

  const getMatchColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getMatchLabel = (score) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    return 'Partial Match';
  };

  const formatSalary = (min, max, currency) => {
    return `${currency}${min.toLocaleString()} - ${currency}${max.toLocaleString()}`;
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return `${Math.floor(diffInDays / 7)}w ago`;
  };

  const recommendedJobs = jobs
    .map(job => ({
      ...job,
      matchScore: calculateMatchScore(job, userSkills)
    }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);

  if (!userSkills.length) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center py-8">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Your Resume</h3>
          <p className="text-gray-600">
            Upload your resume to get personalized job recommendations based on your skills and experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="h-6 w-6 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Recommended Jobs for You</h3>
      </div>

      <div className="space-y-4">
        {recommendedJobs.map((job) => (
          <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">
                      {job.company.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                      {job.title}
                    </h4>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {getTimeAgo(job.postedDate)}
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-3 w-3 mr-1" />
                    {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {job.skills.slice(0, 4).map((skill, index) => {
                    const isMatching = userSkills.some(userSkill => 
                      userSkill.toLowerCase().includes(skill.toLowerCase()) ||
                      skill.toLowerCase().includes(userSkill.toLowerCase())
                    );
                    
                    return (
                      <span
                        key={index}
                        className={`px-2 py-1 text-xs rounded-md ${
                          isMatching 
                            ? 'bg-green-100 text-green-800 font-medium' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {skill}
                        {isMatching && <Star className="h-3 w-3 inline ml-1" />}
                      </span>
                    );
                  })}
                  {job.skills.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-md">
                      +{job.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end space-y-2">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getMatchColor(job.matchScore)}`}>
                  {job.matchScore}% Match
                </div>
                <span className="text-xs text-gray-500">{getMatchLabel(job.matchScore)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <button
                onClick={() => onApply(job.id)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Apply Now
              </button>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {recommendedJobs.length === 0 && (
        <div className="text-center py-8">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Matching Jobs Found</h3>
          <p className="text-gray-600">
            Try updating your skills or check back later for new opportunities.
          </p>
        </div>
      )}
    </div>
  );
}