import React from 'react';
import { useState } from 'react';
import { BarChart3, Users, Briefcase, TrendingUp, Award, Target } from 'lucide-react';
import ResumeUpload from './ResumeUpload';
import JobRecommendations from './JobRecommendations';
import { mockJobs } from '../data/mockData';

/**
 * Dashboard component for both candidates and recruiters
 * @param {Object} props
 * @param {'candidate' | 'recruiter'} props.userType - Type of user
 */
export default function Dashboard({ userType }) {
  const [resumeData, setResumeData] = useState(null);

  const handleResumeUploaded = (data) => {
    setResumeData(data);
  };

  const handleJobApply = (jobId) => {
    console.log('Applying to job:', jobId);
    // Here you would typically make an API call to apply for the job
  };

  const StatCard = ({ icon: Icon, title, value, change, color }) => (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          <p className={`text-sm mt-2 ${color.includes('green') ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  if (userType === 'candidate') {
    return (
      <div className="p-6 space-y-6">
        {/* Resume Upload Section */}
        <ResumeUpload 
          onResumeUploaded={handleResumeUploaded}
          currentResume={resumeData}
        />

        {/* Job Recommendations Section */}
        <JobRecommendations 
          jobs={mockJobs}
          userSkills={resumeData?.extractedSkills || []}
          onApply={handleJobApply}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Briefcase}
            title="Applications Sent"
            value="23"
            change="+12% from last month"
            color="bg-blue-500"
          />
          <StatCard
            icon={Users}
            title="Interview Requests"
            value="8"
            change="+34% from last month"
            color="bg-green-500"
          />
          <StatCard
            icon={TrendingUp}
            title="Profile Views"
            value="156"
            change="+8% from last week"
            color="bg-purple-500"
          />
          <StatCard
            icon={Award}
            title="Skills Badges"
            value="12"
            change="+3 this month"
            color="bg-orange-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Pending Review</span>
                <span className="text-sm font-medium text-gray-900">15</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">In Interview Process</span>
                <span className="text-sm font-medium text-gray-900">5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '22%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Offers Received</span>
                <span className="text-sm font-medium text-gray-900">2</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '9%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Rejected</span>
                <span className="text-sm font-medium text-gray-900">1</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '4%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">React.js</span>
                  <span className="text-sm text-gray-500">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">TypeScript</span>
                  <span className="text-sm text-gray-500">70%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Node.js</span>
                  <span className="text-sm text-gray-500">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">AWS</span>
                  <span className="text-sm text-gray-500">45%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Recruiter Dashboard
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Briefcase}
          title="Active Jobs"
          value="12"
          change="+2 this week"
          color="bg-blue-500"
        />
        <StatCard
          icon={Users}
          title="Total Applications"
          value="248"
          change="+18% from last month"
          color="bg-green-500"
        />
        <StatCard
          icon={Target}
          title="Interviews Scheduled"
          value="15"
          change="+5 this week"
          color="bg-purple-500"
        />
        <StatCard
          icon={Award}
          title="Successful Hires"
          value="8"
          change="+2 this month"
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Jobs</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Senior React Developer</h4>
                <p className="text-sm text-gray-500">45 applications</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">92% match rate</p>
                <p className="text-xs text-gray-500">Posted 3 days ago</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Product Manager</h4>
                <p className="text-sm text-gray-500">32 applications</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">87% match rate</p>
                <p className="text-xs text-gray-500">Posted 1 week ago</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">UX Designer</h4>
                <p className="text-sm text-gray-500">28 applications</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-yellow-600">74% match rate</p>
                <p className="text-xs text-gray-500">Posted 5 days ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Hiring Pipeline</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">New Applications</span>
              <span className="text-sm font-medium text-gray-900">89</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '36%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Under Review</span>
              <span className="text-sm font-medium text-gray-900">67</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '27%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Interview Stage</span>
              <span className="text-sm font-medium text-gray-900">34</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '14%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Final Round</span>
              <span className="text-sm font-medium text-gray-900">12</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '5%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}