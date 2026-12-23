/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} fullName
 * @property {'candidate' | 'recruiter'} userType
 * @property {string} [profileImage]
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Job
 * @property {string} id
 * @property {string} title
 * @property {string} company
 * @property {string} location
 * @property {'full-time' | 'part-time' | 'contract' | 'internship'} type
 * @property {Object} salary
 * @property {number} salary.min
 * @property {number} salary.max
 * @property {string} salary.currency
 * @property {string} description
 * @property {string[]} requirements
 * @property {string[]} skills
 * @property {string} postedDate
 * @property {string} recruiterId
 * @property {'active' | 'closed' | 'draft'} status
 * @property {number} applicationsCount
 */

/**
 * @typedef {Object} Application
 * @property {string} id
 * @property {string} jobId
 * @property {string} candidateId
 * @property {'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired'} status
 * @property {string} appliedDate
 * @property {string} [resume]
 * @property {string} [coverLetter]
 * @property {number} [matchScore]
 */

/**
 * @typedef {User} Candidate
 * @property {string[]} skills
 * @property {number} experience
 * @property {string} education
 * @property {string} [resume]
 * @property {string} [portfolio]
 * @property {Badge[]} badges
 */

/**
 * @typedef {User} Recruiter
 * @property {string} company
 * @property {string} position
 * @property {boolean} verified
 */

/**
 * @typedef {Object} Badge
 * @property {string} id
 * @property {string} name
 * @property {string} icon
 * @property {string} description
 * @property {string} earnedDate
 */

export {};