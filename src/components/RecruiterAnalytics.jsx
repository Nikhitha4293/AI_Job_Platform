import React from 'react';
import { TrendingUp, Users, Eye, MessageSquare, Calendar, Award } from 'lucide-react';

export default function RecruiterAnalytics() {
  const analyticsData = {
    totalViews: 2847,
    totalApplications: 156,
    responseRate: 68,
    averageTimeToHire: 18,
    topPerformingJobs: [
      { title: 'Senior React Developer', applications: 45, views: 234 },
      { title: 'Product Manager', applications: 32, views: 189 },
      { title: 'UX Designer', applications: 28, views: 167 }
    ],
    monthlyStats: [
      { month: 'Jan', applications: 45, hires: 3 },
      { month: 'Feb', applications: 52, hires: 4 },
      { month: 'Mar', applications: 38, hires: 2 },
      { month: 'Apr', applications: 61, hires: 5 }
    ]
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

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
        <div className="flex space-x-2">
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last 6 months</option>
            <option>Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Eye}
          title="Total Job Views"
          value={analyticsData.totalViews.toLocaleString()}
          change="+12% from last month"
          color="bg-blue-500"
        />
        <StatCard
          icon={Users}
          title="Total Applications"
          value={analyticsData.totalApplications}
          change="+18% from last month"
          color="bg-green-500"
        />
        <StatCard
          icon={MessageSquare}
          title="Response Rate"
          value={`${analyticsData.responseRate}%`}
          change="+5% from last month"
          color="bg-purple-500"
        />
        <StatCard
          icon={Calendar}
          title="Avg. Time to Hire"
          value={`${analyticsData.averageTimeToHire} days`}
          change="-3 days from last month"
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Jobs */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-4">
            <Award className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Jobs</h3>
          </div>
          <div className="space-y-4">
            {analyticsData.topPerformingJobs.map((job, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{job.title}</h4>
                  <p className="text-sm text-gray-500">{job.applications} applications</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-600">{job.views} views</p>
                  <p className="text-xs text-gray-500">
                    {Math.round((job.applications / job.views) * 100)}% conversion
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Monthly Trends</h3>
          </div>
          <div className="space-y-4">
            {analyticsData.monthlyStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{stat.month}</span>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-900">{stat.applications} applications</p>
                    <p className="text-xs text-gray-500">{stat.hires} hires</p>
                  </div>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${(stat.hires / stat.applications) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hiring Pipeline Visualization */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hiring Pipeline Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-blue-600">89</span>
            </div>
            <p className="text-sm font-medium text-gray-900">New Applications</p>
            <p className="text-xs text-gray-500">This month</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-yellow-600">34</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Under Review</p>
            <p className="text-xs text-gray-500">In progress</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-purple-600">15</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Interviews</p>
            <p className="text-xs text-gray-500">Scheduled</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-green-600">8</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Offers Made</p>
            <p className="text-xs text-gray-500">Pending response</p>
          </div>
        </div>
      </div>
    </div>
  );
}