import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import AuthForm from './components/AuthForm';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import JobCard from './components/JobCard';
import FilterSidebar from './components/FilterSidebar';
import CandidateCard from './components/CandidateCard';
import JobPostingForm from './components/JobPostingForm';
import RecruiterAnalytics from './components/RecruiterAnalytics';
import { mockJobs, mockCandidate, mockRecruiter, mockCandidates } from './data/mockData';

function App() {
  const { user, isLoading, login, logout, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showJobPostingForm, setShowJobPostingForm] = useState(false);
  const [jobs, setJobs] = useState(mockJobs);
  
  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthForm onLogin={login} />;
  }

  const userType = user?.userType || 'candidate';
  const currentUser = user;

  const handleJobPost = (jobData) => {
    const newJob = {
      ...jobData,
      id: Math.random().toString(36).substr(2, 9),
      recruiterId: currentUser?.id || 'rec1'
    };
    setJobs(prev => [newJob, ...prev]);
    setShowJobPostingForm(false);
  };

  const handleCandidateAction = (action, candidateId) => {
    console.log(`${action} candidate:`, candidateId);
    // Here you would typically make an API call
  };

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return <Dashboard userType={userType} />;
    }

    if (activeTab === 'analytics' && userType === 'recruiter') {
      return <RecruiterAnalytics />;
    }

    if (activeTab === 'jobs' || activeTab === 'candidates') {
      if (activeTab === 'candidates' && userType === 'recruiter') {
        return (
          <div className="flex h-full">
            <FilterSidebar userType={userType} />
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Find Top Candidates</h1>
                  <p className="text-gray-600">Browse qualified candidates for your open positions</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {mockCandidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    onViewProfile={(id) => handleCandidateAction('view', id)}
                    onMessage={(id) => handleCandidateAction('message', id)}
                    onDownloadResume={(id) => handleCandidateAction('download', id)}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="flex h-full">
          <FilterSidebar userType={userType} />
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {userType === 'candidate' ? 'Find Your Next Opportunity' : 'My Job Postings'}
                </h1>
                <p className="text-gray-600">
                  {userType === 'candidate' 
                    ? 'Discover jobs that match your skills and preferences'
                    : 'Manage your job postings and track applications'
                  }
                </p>
              </div>
              {userType === 'recruiter' && (
                <button
                  onClick={() => setShowJobPostingForm(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Post New Job
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  userType={userType}
                  onApply={(jobId) => console.log('Apply to job:', jobId)}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'applications') {
      return (
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">My Applications</h1>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Job Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Applied Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Match Score
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockJobs.slice(0, 3).map((job, index) => (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{job.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{job.company}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          index === 0 ? 'bg-yellow-100 text-yellow-800' :
                          index === 1 ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {index === 0 ? 'Under Review' : index === 1 ? 'Interview' : 'Applied'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Jan {16 - index}, 2024
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-900 mr-2">
                            {92 - index * 5}%
                          </span>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${92 - index * 5}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </h1>
        <p className="text-gray-600">This section is coming soon!</p>
      </div>
    );
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header currentUser={currentUser} userType={userType} onLogout={logout} />
      
      <div className="flex-1 flex overflow-hidden">
        <Navigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          userType={userType}
        />
        
        <main className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto">
            {renderContent()}
          </div>
        </main>
      </div>
      
      {showJobPostingForm && (
        <JobPostingForm
          onClose={() => setShowJobPostingForm(false)}
          onSubmit={handleJobPost}
        />
      )}
    </div>
  );
}

export default App;