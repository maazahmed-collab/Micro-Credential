export interface Credential {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  status: 'verified' | 'pending' | 'rejected';
  nsqfLevel: number;
  blockchainHash?: string;
  certificateUrl?: string;
  skills: string[];
}

export interface Learner {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
  totalCredentials: number;
  verifiedCredentials: number;
  nsqfLevel: number;
  credentials: Credential[];
  publicProfile: boolean;
}

export interface Employer {
  id: string;
  name: string;
  company: string;
  email: string;
}

// Mock Learners Data
export const mockLearners: Learner[] = [
  {
    id: "L001",
    name: "Rohan Kumar",
    email: "rohan.kumar@email.com",
    totalCredentials: 2,
    verifiedCredentials: 2,
    nsqfLevel: 6,
    publicProfile: true,
    credentials: [
      {
        id: "C001",
        title: "Full Stack Web Development",
        issuer: "SWAYAM",
        issueDate: "2024-08-15",
        status: "verified",
        nsqfLevel: 6,
        blockchainHash: "0xa1b2c3d4e5f6789...",
        skills: ["React", "Node.js", "MongoDB", "JavaScript", "HTML", "CSS"]
      },
      {
        id: "C002", 
        title: "Digital Marketing Fundamentals",
        issuer: "Coursera",
        issueDate: "2024-07-20",
        status: "verified",
        nsqfLevel: 4,
        blockchainHash: "0xf6e5d4c3b2a1987...",
        skills: ["SEO", "Social Media Marketing", "Content Strategy", "Analytics"]
      }
    ]
  },
  {
    id: "L002",
    name: "Aditi Sharma",
    email: "aditi.sharma@email.com",
    totalCredentials: 2,
    verifiedCredentials: 1,
    nsqfLevel: 5,
    publicProfile: true,
    credentials: [
      {
        id: "C003",
        title: "Python Programming Basics",
        issuer: "Coursera",
        issueDate: "2024-06-10",
        status: "verified",
        nsqfLevel: 4,
        blockchainHash: "0xabc123def456789...",
        skills: ["Python", "Programming", "Data Structures", "Algorithms"]
      },
      {
        id: "C004",
        title: "Data Analytics with Excel",
        issuer: "SWAYAM",
        issueDate: "2024-09-05",
        status: "pending",
        nsqfLevel: 5,
        skills: ["Excel", "Data Analysis", "Charts", "Pivot Tables"]
      }
    ]
  },
  {
    id: "L003",
    name: "Arjun Mehta",
    email: "arjun.mehta@email.com",
    totalCredentials: 1,
    verifiedCredentials: 1,
    nsqfLevel: 5,
    publicProfile: true,
    credentials: [
      {
        id: "C005",
        title: "Cybersecurity Essentials",
        issuer: "Udemy",
        issueDate: "2024-05-12",
        status: "verified",
        nsqfLevel: 5,
        blockchainHash: "0xcdef123456789ab...",
        skills: ["Network Security", "Ethical Hacking", "Risk Assessment", "Compliance"]
      }
    ]
  }
];

// Mock Employers Data  
export const mockEmployers: Employer[] = [
  {
    id: "E001",
    name: "Rajesh Singh",
    company: "TechCorp India",
    email: "rajesh@techcorp.in"
  },
  {
    id: "E002", 
    name: "Sarah Johnson",
    company: "Digital Solutions Ltd",
    email: "sarah@digitalsolutions.com"
  },
  {
    id: "E003",
    name: "Amit Gupta",
    company: "InnovateTech",
    email: "amit@innovatetech.in"
  }
];

// NSQF Level Descriptions
export const nsqfLevels = {
  1: { title: "Certificate I", description: "Basic job skills" },
  2: { title: "Certificate II", description: "Basic operational knowledge" },
  3: { title: "Certificate III", description: "Job ready with minimal supervision" },
  4: { title: "Certificate IV", description: "Higher skill and knowledge" },
  5: { title: "Diploma", description: "Supervisory skills" },
  6: { title: "Advanced Diploma", description: "Technical specialist skills" },
  7: { title: "Bachelor Degree", description: "Professional knowledge and skills" },
  8: { title: "Bachelor Honours", description: "Advanced professional skills" },
  9: { title: "Master Degree", description: "Specialized professional skills" },
  10: { title: "Doctoral Degree", description: "Highest level of specialized knowledge" }
};

// Platform Integration Options
export const platformIntegrations = [
  {
    name: "Coursera",
    logo: "🎓",
    connected: true,
    credentialsCount: 3
  },
  {
    name: "SWAYAM",
    logo: "🇮🇳", 
    connected: true,
    credentialsCount: 2
  },
  {
    name: "edX",
    logo: "📚",
    connected: false,
    credentialsCount: 0
  },
  {
    name: "Udemy",
    logo: "💻",
    connected: true,
    credentialsCount: 1
  },
  {
    name: "LinkedIn Learning",
    logo: "💼",
    connected: false,
    credentialsCount: 0
  }
];