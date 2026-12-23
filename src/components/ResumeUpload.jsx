import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';

/**
 * Resume upload component with drag and drop functionality
 * @param {Object} props
 * @param {Function} props.onResumeUploaded - Callback when resume is uploaded
 * @param {Object} props.currentResume - Current resume data
 */
export default function ResumeUpload({ onResumeUploaded, currentResume }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    setUploadError('');
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Please upload a PDF or Word document');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size must be less than 5MB');
      return;
    }

    setIsUploading(true);

    try {
      // Simulate resume parsing and skill extraction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock extracted data from resume
      const extractedData = {
        fileName: file.name,
        fileSize: file.size,
        uploadDate: new Date().toISOString(),
        extractedSkills: [
          'JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 
          'SQL', 'Git', 'AWS', 'MongoDB', 'Express.js'
        ],
        experience: 3,
        education: 'Bachelor of Science in Computer Science',
        summary: 'Experienced full-stack developer with expertise in modern web technologies and cloud platforms.',
        workExperience: [
          {
            company: 'Tech Solutions Inc.',
            position: 'Frontend Developer',
            duration: '2022 - Present',
            description: 'Developed responsive web applications using React and TypeScript'
          },
          {
            company: 'StartupXYZ',
            position: 'Junior Developer',
            duration: '2021 - 2022',
            description: 'Built REST APIs and worked on database optimization'
          }
        ]
      };

      onResumeUploaded(extractedData);
    } catch (error) {
      setUploadError('Failed to process resume. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const removeResume = () => {
    onResumeUploaded(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (currentResume) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Your Resume</h3>
          <button
            onClick={removeResume}
            className="text-red-600 hover:text-red-700 p-1"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <FileText className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{currentResume.fileName}</p>
            <p className="text-sm text-gray-500">
              Uploaded on {new Date(currentResume.uploadDate).toLocaleDateString()}
            </p>
          </div>
          <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Extracted Skills</h4>
            <div className="flex flex-wrap gap-2">
              {currentResume.extractedSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Experience</h4>
              <p className="text-sm text-gray-600">{currentResume.experience} years</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Education</h4>
              <p className="text-sm text-gray-600">{currentResume.education}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Your Resume</h3>
      
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isUploading ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <div>
              <p className="text-lg font-medium text-gray-900">Processing Resume...</p>
              <p className="text-sm text-gray-500">Extracting skills and experience</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Upload className="h-12 w-12 text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-medium text-gray-900">
                Drop your resume here, or{' '}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-blue-600 hover:text-blue-700"
                >
                  browse
                </button>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Supports PDF, DOC, DOCX (Max 5MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {uploadError && (
        <div className="mt-4 flex items-center space-x-2 text-red-600">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm">{uploadError}</p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}