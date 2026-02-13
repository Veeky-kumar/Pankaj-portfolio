// Extensible data structures for easy future updates

export interface Skill {
  name: string;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  context?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  cgpa?: string;
  location: string;
  backgroundImage: string;
  highlights?: string[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  image: string;
  link?: string;
  category: 'hackathon' | 'certification' | 'award';
}

// Personal Details
export const personalDetails = {
  name: "Pankaj Kumar",
  title: "Infrastructure Security Engineer – IAM & Cloud Security",
  email: "pk133162@gmail.com",
  location: "Bengaluru, India",
  linkedin: "https://www.linkedin.com/in/pankaj-kumar-37683a196/",
  github: "https://github.com/pankaj-2", 
  leetcode: "https://leetcode.com/pankaj-2", 
  resumePath: "https://drive.google.com/file/d/1R6iL-p2Cfk5YP9jMVNQW89bbRRLYUNiK/view?usp=sharing",
  videoIntroUrl: "", 
  phone: "+91-9636588477",
  heroPhoto: "", // Leave empty to use local placeholder initially
  heroDescription: "Building secure Multi-Cloud Infrastructure and IAM Workflows. Reducing manual operations through Terraform and PowerShell automation."
};

// Skill categories for display
export const skillCategories = [
  { key: "cloud_security", label: "Cloud Security" },
  { key: "iac", label: "Infrastructure as Code" },
  { key: "iam_tools", label: "IAM Tools" },
  { key: "automation", label: "Programming & Automation" },
  { key: "security_frameworks", label: "Security Frameworks" },
  { key: "other", label: "Other Technical Skills" },
] as const;

// Skills - Add new skills here
export const initialSkills: Skill[] = [
  // Cloud Security
  { name: "AWS", category: "cloud_security" },
  { name: "Azure", category: "cloud_security" },
  { name: "Multi-Cloud Architecture", category: "cloud_security" },
  { name: "IAM & VPC Security", category: "cloud_security" },
  { name: "KMS & Secrets Management", category: "cloud_security" },
  { name: "Logging & Monitoring", category: "cloud_security" },
  
  // Infrastructure as Code
  { name: "Terraform", category: "iac" },
  { name: "State Management", category: "iac" },
  { name: "Version Control (Git)", category: "iac" },
  { name: "Compliance Templates", category: "iac" },

  // IAM Tools
  { name: "Microsoft Entra ID (Azure AD)", category: "iam_tools" },
  { name: "PIM & Access Packages", category: "iam_tools" },
  { name: "Entitlement Management", category: "iam_tools" },
  { name: "Azure Logic Apps", category: "iam_tools" },
  { name: "CyberArk PAM", category: "iam_tools" },

  // Programming & Automation
  { name: "PowerShell", category: "automation" },
  { name: "Python", category: "automation" },
  { name: "Bash", category: "automation" },
  { name: "REST APIs", category: "automation" },
  
  // Security Frameworks
  { name: "CIS Benchmarks", category: "security_frameworks" },
  { name: "NIST & ISO27001", category: "security_frameworks" },
  { name: "Zero Trust & SoD", category: "security_frameworks" },
  { name: "RBAC & PAM", category: "security_frameworks" },
  
  // Other
  { name: "Git/GitHub", category: "other" },
  { name: "SQL", category: "other" },
  { name: "Linux Server Administration", category: "other" },
  { name: "CI/CD Fundamentals", category: "other" },
];

// Projects - Add new projects here
export const initialProjects: Project[] = [
  {
    id: "terraform-multi-cloud",
    title: "Secure Multi-Cloud Infrastructure",
    description: "Automated provisioning of secure compute, networking, and IAM resources on Azure and AWS using Terraform.",
    technologies: ["Terraform", "AWS", "Azure", "IAM"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    context: "Professional Project"
  },
  {
    id: "iam-automation",
    title: "IAM Lifecycle Automation",
    description: "Engineered workflows with Azure Logic Apps to automate onboarding/offboarding and entitlement management.",
    technologies: ["Azure Logic Apps", "Microsoft Entra ID", "PowerShell"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    context: "Professional Project"
  },
  {
    id: "security-auditing-tool",
    title: "Entra ID Auditing Tool",
    description: "Built custom PowerShell scripts to audit roles, assignments, and access packages in Microsoft Entra ID.",
    technologies: ["PowerShell", "Microsoft Entra ID", "Security Governance"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    context: "Professional Project"
  },
];

// Education - Add new education entries here
export const education: Education[] = [
  {
    id: "btech-cse",
    institution: "I.K. Gujral Punjab Technical University",
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    duration: "2019 – 2023",
    location: "Jalandhar, India",
    backgroundImage: "ptu-campus", 
    highlights: ["CGPA: 8.24/10.0"],
  },
];

// Experience - Add new experience entries here
export const experience: Experience[] = [
  {
    id: "schneider-fte",
    title: "Infrastructure Security Engineer – IAM & Cloud Security",
    company: "Schneider Electric",
    location: "Bengaluru, India",
    duration: "Sep 2023 – Present",
    responsibilities: [
      "Designed and deployed secure multi-cloud infrastructure using Terraform on Azure and AWS.",
      "Developed robust Terraform templates for EC2 and Azure VMs following CIS benchmarks.",
      "Integrated Terraform state management and modular templates for scalable deployments.",
      "Implemented Azure and AWS IAM security controls, custom roles, and least-privilege policies.",
      "Engineered Azure Logic Apps workflows reducing manual IAM operations by 40%.",
      "Built PowerShell automation scripts for Microsoft Entra ID governance and auditing.",
      "Integrated PKI certificates with App Registrations for secure cloud API authentication.",
      "Governed Access Packages, PIM roles, and Entitlement Management policies.",
      "Collaborated on CyberArk PAM implementation for privileged credential security.",
      "Managed hybrid identity security between on-prem AD and Azure AD."
    ],
  },
  {
    id: "schneider-intern",
    title: "Intern – Cloud & IAM Security",
    company: "Schneider Electric",
    location: "Bengaluru, India",
    duration: "Feb 2023 – Aug 2023",
    responsibilities: [
      "Automated access request workflows using Azure Logic Apps, reducing latency.",
      "Supported Azure AD operations including role assignments and conditional access.",
      "Assisted in cloud identity governance audits to align with security policies."
    ],
  },
];

// Achievements - Add your certificates and hackathon wins here
export const initialAchievements: Achievement[] = [
  {
    id: "az-500",
    title: "Azure Security Engineer Associate (AZ-500)",
    issuer: "Microsoft",
    date: "May 2025",
    description: "Validation of expertise in implementing security controls and threat protection.",
    image: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&q=80&w=400",
    category: 'certification'
  },
  {
    id: "terraform-assoc",
    title: "Terraform Associate (003)",
    issuer: "HashiCorp",
    date: "Expected Jan 2026",
    description: "In-progress certification for infrastructure automation with Terraform.",
    image: "https://images.unsplash.com/photo-1618401471353-b98aadebc258?auto=format&fit=crop&q=80&w=400",
    category: 'certification'
  },
  {
    id: "psm-i",
    title: "Professional Scrum Master I (PSM I)",
    issuer: "Scrum.org",
    date: "Sep 2025",
    description: "Understanding of Scrum framework and its application in agile environments.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400",
    category: 'certification'
  },
  {
    id: "leetcode-dsa",
    title: "225+ Problems Solved",
    issuer: "LeetCode",
    date: "2022",
    description: "Proficiency in Data Structures and Algorithms.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400",
    category: 'award'
  },
];

// About me text
export const aboutMe = {
  text: "Infrastructure Security Engineer specialized in IAM and Cloud Security with extensive experience in Azure and AWS. I focus on automating secure multi-cloud environments using Terraform and PowerShell. Dedicated to implementing Zero Trust principles, robust identity governance, and reducing manual operations through intelligent automation.",
  highlights: [
    { icon: "Shield", label: "Cloud Security" },
    { icon: "Lock", label: "Identity & Access Management" },
    { icon: "Code", label: "Infrastructure as Code" },
    { icon: "Cpu", label: "Automation" },
  ],
};
