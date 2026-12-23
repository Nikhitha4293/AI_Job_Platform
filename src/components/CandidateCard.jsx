import React from 'react';
import { User, MapPin, Clock, Star, Award, Eye, MessageSquare, Download } from 'lucide-react';

/**
 * Candidate card component for recruiters
 * @param {Object} props
 * @param {Object} props.candidate - Candidate object
 * @param {Function} props.onViewProfile - View profile callback
 * @param {Function} props.onMessage - Message callback
 * @param {Function} props.onDownloadResume - Download resume callback
 */
export default function CandidateCard({ candidate, onViewProfile, onMessage, onDownloadResume }) {
  const getExperienceLevel = (years) => {
    if (years < 2) return 'Junior';
    if (years < 5) return 'Mid-level';
    if (years < 8) return 'Senior';
    return 'Lead/Principal';
  };

  const getExperienceColor = (years) => {
    if (years < 2) return 'bg-blue-100 text-blue-800';
    if (years < 5) return 'bg-green-100 text-green-800';
    if (years < 8) return 'bg-purple-100 text-purple-800';
    return 'bg-orange-100 text-orange-800';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
            {candidate.profileImage ? (
              <img 
                src={candidate.profileImage} 
                alt={candidate.fullName}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <User className="h-8 w-8 text-blue-600" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer transition-colors">
              {candidate.fullName}
            </h3>
            <p className="text-gray-600">{candidate.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getExperienceColor(candidate.experience)}`}>
                {getExperienceLevel(candidate.experience)}
              </span>
              <span className="text-sm text-gray-500">{candidate.experience} years exp.</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {candidate.badges.length > 0 && (
            <div className="flex items-center space-x-1">
              <Award className="h-4 w-4 text-yellow-500" />
              <span className="text-sm text-gray-600">{candidate.badges.length}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">{candidate.education}</p>
        <div className="flex flex-wrap gap-2">
          {candidate.skills.slice(0, 6).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
            >
              {skill}
            </span>
          ))}
          {candidate.skills.length > 6 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-md">
              +{candidate.skills.length - 6} more
            </span>
          )}
        </div>
      </div>

      {candidate.badges.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Achievements</h4>
          <div className="flex space-x-2">
            {candidate.badges.slice(0, 3).map((badge) => (
              <div
                key={badge.id}
                className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-md"
                title={badge.description}
              >
                <span className="text-sm">{badge.icon}</span>
                <span className="text-xs text-yellow-800">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="flex space-x-2">
          <button
            onClick={() => onViewProfile(candidate.id)}
            className="flex items-center space-x-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            <Eye className="h-4 w-4" />
            <span>View Profile</span>
          </button>
          <button
            onClick={() => onMessage(candidate.id)}
            className="flex items-center space-x-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Message</span>
          </button>
        </div>
        
        {candidate.resume && (
          <button
            onClick={() => onDownloadResume(candidate.id)}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </button>
        )}
      </div>
    </div>
  );
}