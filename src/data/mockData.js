export const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA / Remote',
    type: 'full-time',
    salary: { min: 120000, max: 180000, currency: '$' },
    description: 'We are looking for a Senior React Developer to join our growing team. You will be responsible for developing and maintaining web applications using modern React ecosystem.',
    requirements: [
      '5+ years of React development experience',
      'Strong TypeScript knowledge',
      'Experience with state management (Redux/Context)',
      'Familiarity with testing frameworks (Jest, RTL)'
    ],
    skills: ['React', 'TypeScript', 'Redux', 'Jest', 'Node.js'],
    postedDate: '2024-01-15T10:00:00Z',
    recruiterId: 'rec1',
    status: 'active',
    applicationsCount: 45
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'StartupXYZ',
    location: 'New York, NY',
    type: 'full-time',
    salary: { min: 100000, max: 140000, currency: '$' },
    description: 'Join our product team to drive the strategy and execution of our core platform. You will work closely with engineering, design, and business teams.',
    requirements: [
      '3+ years of product management experience',
      'Experience with agile methodologies',
      'Strong analytical and communication skills',
      'Technical background preferred'
    ],
    skills: ['Product Strategy', 'Agile', 'Analytics', 'User Research', 'Roadmapping'],
    postedDate: '2024-01-14T14:30:00Z',
    recruiterId: 'rec1',
    status: 'active',
    applicationsCount: 32
  },
  {
    id: '3',
    title: 'Full Stack JavaScript Developer',
    company: 'WebTech Solutions',
    location: 'Remote',
    type: 'full-time',
    salary: { min: 90000, max: 130000, currency: '$' },
    description: 'We are looking for a Full Stack JavaScript Developer to work on modern web applications using React, Node.js, and MongoDB.',
    requirements: [
      '3+ years of JavaScript development experience',
      'Experience with React and Node.js',
      'Knowledge of MongoDB and Express.js',
      'Familiarity with Git and Agile methodologies'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express.js', 'Git'],
    postedDate: '2024-01-16T08:00:00Z',
    recruiterId: 'rec1',
    status: 'active',
    applicationsCount: 23
  },
  {
    id: '4',
    title: 'Python Backend Developer',
    company: 'DataCorp Inc.',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 110000, max: 150000, currency: '$' },
    description: 'Join our backend team to build scalable APIs and data processing systems using Python, Django, and PostgreSQL.',
    requirements: [
      '4+ years of Python development experience',
      'Experience with Django or Flask',
      'Knowledge of SQL databases',
      'Experience with REST API development'
    ],
    skills: ['Python', 'Django', 'PostgreSQL', 'REST API', 'AWS', 'Docker'],
    postedDate: '2024-01-15T12:00:00Z',
    recruiterId: 'rec2',
    status: 'active',
    applicationsCount: 31
  },
  {
    id: '5',
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'Austin, TX / Remote',
    type: 'contract',
    salary: { min: 80000, max: 120000, currency: '$' },
    description: 'We need a creative UX/UI Designer to help design user-centered digital experiences for our clients across various industries.',
    requirements: [
      '4+ years of UX/UI design experience',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio demonstrating design process',
      'Experience with user research and testing'
    ],
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Usability Testing'],
    postedDate: '2024-01-13T09:15:00Z',
    recruiterId: 'rec2',
    status: 'active',
    applicationsCount: 28
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Seattle, WA',
    type: 'full-time',
    salary: { min: 110000, max: 160000, currency: '$' },
    description: 'We are seeking a DevOps Engineer to improve our infrastructure, deployment processes, and monitoring systems.',
    requirements: [
      '3+ years of DevOps/Infrastructure experience',
      'Experience with AWS/Azure/GCP',
      'Knowledge of containerization (Docker, Kubernetes)',
      'CI/CD pipeline experience'
    ],
    skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Python'],
    postedDate: '2024-01-12T16:45:00Z',
    recruiterId: 'rec2',
    status: 'active',
    applicationsCount: 38
  },
  {
    id: '7',
    title: 'Full Stack Developer Intern',
    company: 'EduTech Inc.',
    location: 'Boston, MA',
    type: 'internship',
    salary: { min: 25, max: 35, currency: '$' },
    description: 'Great opportunity for students to gain hands-on experience in full-stack development working on educational technology products.',
    requirements: [
      'Currently pursuing CS degree or bootcamp',
      'Basic knowledge of JavaScript and React',
      'Enthusiasm for learning and growth',
      'Available for 3-month commitment'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'],
    postedDate: '2024-01-11T11:20:00Z',
    recruiterId: 'rec1',
    status: 'active',
    applicationsCount: 67
  },
  {
    id: '8',
    title: 'Frontend React Developer',
    company: 'ModernWeb Co.',
    location: 'Los Angeles, CA / Remote',
    type: 'full-time',
    salary: { min: 95000, max: 135000, currency: '$' },
    description: 'We are seeking a Frontend React Developer to build beautiful, responsive user interfaces for our web applications.',
    requirements: [
      '3+ years of React development experience',
      'Strong knowledge of JavaScript and TypeScript',
      'Experience with modern CSS frameworks',
      'Knowledge of state management libraries'
    ],
    skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Redux', 'Tailwind CSS'],
    postedDate: '2024-01-14T10:30:00Z',
    recruiterId: 'rec1',
    status: 'active',
    applicationsCount: 42
  }
];

export const mockApplications = [
  {
    id: 'app1',
    jobId: '1',
    candidateId: 'cand1',
    status: 'reviewing',
    appliedDate: '2024-01-16T09:30:00Z',
    matchScore: 92
  },
  {
    id: 'app2',
    jobId: '2',
    candidateId: 'cand1',
    status: 'shortlisted',
    appliedDate: '2024-01-15T14:15:00Z',
    matchScore: 87
  },
  {
    id: 'app3',
    jobId: '4',
    candidateId: 'cand1',
    status: 'pending',
    appliedDate: '2024-01-14T16:20:00Z',
    matchScore: 74
  }
];

export const mockCandidate = {
  id: 'cand1',
  email: 'john.doe@example.com',
  fullName: 'John Doe',
  userType: 'candidate',
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
  experience: 4,
  education: 'BS Computer Science - Stanford University',
  createdAt: '2024-01-10T00:00:00Z',
  badges: [
    {
      id: 'b1',
      name: 'React Expert',
      icon: '⚛️',
      description: 'Completed advanced React certification',
      earnedDate: '2024-01-01T00:00:00Z'
    },
    {
      id: 'b2',
      name: 'Quick Applier',
      icon: '⚡',
      description: 'Applied to 10+ jobs this month',
      earnedDate: '2024-01-15T00:00:00Z'
    }
  ]
};

export const mockRecruiter = {
  id: 'rec1',
  email: 'recruiter@techcorp.com',
  fullName: 'Sarah Johnson',
  userType: 'recruiter',
  company: 'TechCorp Inc.',
  position: 'Senior Technical Recruiter',
  verified: true,
  createdAt: '2023-12-01T00:00:00Z'
};

export const mockCandidates = [
  {
    id: 'cand1',
    email: 'john.doe@example.com',
    fullName: 'John Doe',
    userType: 'candidate',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
    experience: 4,
    education: 'BS Computer Science - Stanford University',
    resume: 'john_doe_resume.pdf',
    portfolio: 'https://johndoe.dev',
    createdAt: '2024-01-10T00:00:00Z',
    badges: [
      {
        id: 'b1',
        name: 'React Expert',
        icon: '⚛️',
        description: 'Completed advanced React certification',
        earnedDate: '2024-01-01T00:00:00Z'
      },
      {
        id: 'b2',
        name: 'Quick Applier',
        icon: '⚡',
        description: 'Applied to 10+ jobs this month',
        earnedDate: '2024-01-15T00:00:00Z'
      }
    ]
  },
  {
    id: 'cand2',
    email: 'jane.smith@example.com',
    fullName: 'Jane Smith',
    userType: 'candidate',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
    experience: 6,
    education: 'MS Software Engineering - MIT',
    resume: 'jane_smith_resume.pdf',
    createdAt: '2024-01-08T00:00:00Z',
    badges: [
      {
        id: 'b3',
        name: 'Python Master',
        icon: '🐍',
        description: 'Expert level Python developer',
        earnedDate: '2023-12-20T00:00:00Z'
      }
    ]
  },
  {
    id: 'cand3',
    email: 'mike.wilson@example.com',
    fullName: 'Mike Wilson',
    userType: 'candidate',
    skills: ['JavaScript', 'Vue.js', 'MongoDB', 'Express.js', 'GraphQL'],
    experience: 3,
    education: 'BS Information Technology - UC Berkeley',
    resume: 'mike_wilson_resume.pdf',
    createdAt: '2024-01-12T00:00:00Z',
    badges: [
      {
        id: 'b4',
        name: 'Full Stack',
        icon: '🔧',
        description: 'Proficient in full-stack development',
        earnedDate: '2024-01-10T00:00:00Z'
      }
    ]
  },
  {
    id: 'cand4',
    email: 'sarah.davis@example.com',
    fullName: 'Sarah Davis',
    userType: 'candidate',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
    experience: 5,
    education: 'BFA Graphic Design - RISD',
    resume: 'sarah_davis_resume.pdf',
    portfolio: 'https://sarahdavis.design',
    createdAt: '2024-01-05T00:00:00Z',
    badges: [
      {
        id: 'b5',
        name: 'Design Pro',
        icon: '🎨',
        description: 'Award-winning designer',
        earnedDate: '2023-11-15T00:00:00Z'
      },
      {
        id: 'b6',
        name: 'User Advocate',
        icon: '👥',
        description: 'Specializes in user-centered design',
        earnedDate: '2024-01-03T00:00:00Z'
      }
    ]
  },
  {
    id: 'cand5',
    email: 'alex.chen@example.com',
    fullName: 'Alex Chen',
    userType: 'candidate',
    skills: ['Java', 'Spring Boot', 'Microservices', 'AWS', 'Jenkins'],
    experience: 7,
    education: 'MS Computer Science - Carnegie Mellon',
    resume: 'alex_chen_resume.pdf',
    createdAt: '2024-01-03T00:00:00Z',
    badges: [
      {
        id: 'b7',
        name: 'Senior Dev',
        icon: '🏆',
        description: 'Senior level developer',
        earnedDate: '2023-10-01T00:00:00Z'
      }
    ]
  },
  {
    id: 'cand6',
    email: 'emily.brown@example.com',
    fullName: 'Emily Brown',
    userType: 'candidate',
    skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Git'],
    experience: 1,
    education: 'Coding Bootcamp Graduate - General Assembly',
    resume: 'emily_brown_resume.pdf',
    createdAt: '2024-01-14T00:00:00Z',
    badges: [
      {
        id: 'b8',
        name: 'Rising Star',
        icon: '⭐',
        description: 'Promising new developer',
        earnedDate: '2024-01-14T00:00:00Z'
      }
    ]
  }
];