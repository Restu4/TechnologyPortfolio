 export const personalInfo = {
  name: "Mohamad Restu Mutia Sena",
  tagline: "Building Secure, Scalable, and Data-Driven Digital Systems.",
  email: "mrestumutiasena@gmail.com",
  github: "https://github.com/Restu4",
  linkedin: "https://linkedin.com/in/Mohamad-Restu",
  resumeUrl: "/Mohamad Restu Mutia Sena-resume.pdf",
};

export const about = {
  bio: "Multidisciplinary technologist with experience in network engineering, software development, and data analytics. Now pursuing cybersecurity to protect digital ecosystems as a SOC Analyst.",
  pillars: [
    {
      icon: "shield",
      title: "Security Mindset",
      description: "Building systems with security in mind.",
    },
    {
      icon: "brain",
      title: "Intelligent Systems",
      description: "Leveraging AI for smarter decision-making.",
    },
    {
      icon: "code",
      title: "Development",
      description: "Creating scalable digital solutions.",
    },
    {
      icon: "server",
      title: "Infrastructure",
      description: "Understanding networks and system reliability.",
    },
    {
      icon: "chart",
      title: "Analytics",
      description: "Turning data into actionable insights.",
    },
  ],
};

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  gradient: string;
  link?: string;
  image?: string;
  badge?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  shortDescription: string;
  bullets: string[];
}

export const projects = {
  featured: {
    title: "SmartProcure",
    subtitle: "Intelligent Procurement & Supply Chain Planner",
    description: "AI-powered procurement platform for optimizing purchasing, forecasting, and supplier evaluation.",
    problem: "Manual procurement processes lead to inefficient purchasing and inaccurate forecasting.",
    solution: "AI-powered platform that automates procurement planning and supplier evaluation.",
    impact: "Optimized purchasing decisions and improved operational efficiency.",
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "AI Integration"],
    gradient: "from-zinc-800 via-zinc-900 to-black",
    image: "/SmartProcure.png",
    link: "https://github.com/Restu4/IntelligentProcurement-SupplyChainManagementPlatform.git",
  },
  featuredGrid: [
    {
      title: "SOCVision",
      subtitle: "Security Operations Center Monitoring Dashboard",
      description: "SOC dashboard for security monitoring, threat detection, and incident tracking.",
      problem: "Security teams lack unified visibility across monitoring workflows and incidents.",
      solution: "Built a SOC dashboard integrating threat detection, alert management, and analytics.",
      impact: "Improved incident visibility and streamlined security operations.",
      tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Tailwind CSS"],
      gradient: "from-zinc-800 via-zinc-900 to-black",
      link: "https://github.com/Restu4/SOCVision.git",
      image: "/SOCVision.png",
    },
    {
      title: "NetWatch",
      subtitle: "Network & Infrastructure Monitoring System",
      description: "Real-time platform for tracking network devices, infrastructure health, and traffic.",
      problem: "Network infrastructure lacks real-time visibility into device health and performance.",
      solution: "Developed a monitoring platform tracking devices, traffic, and system availability.",
      impact: "Enhanced infrastructure observability and operational performance.",
      tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Socket.IO"],
      gradient: "from-zinc-800 via-zinc-900 to-black",
      link: "https://github.com/Restu4/NetWatch.git",
      image: "/NetWatch.png",
    },
  ],
  additional: [
    {
      title: "SecureVault",
      subtitle: "Enterprise Authentication & Access Management Platform",
      description: "Identity and access management platform with RBAC and audit logging.",
      problem: "Applications need secure access management with granular control and auditability.",
      solution: "Implemented authentication, RBAC, and comprehensive audit logging.",
      impact: "Enterprise-grade security with full access traceability.",
      tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Tailwind CSS"],
      gradient: "from-zinc-800 via-zinc-900 to-black",
      image: "/SecureVault.png",
      link: "https://github.com/Restu4/SecureVault.git",
    },
    {
      title: "VulnScope",
      subtitle: "Vulnerability Assessment & Security Risk Analysis Platform",
      description: "Vulnerability management platform for risk scoring and remediation.",
      problem: "Organizations struggle to identify and prioritize security vulnerabilities effectively.",
      solution: "Created a platform with risk scoring and structured remediation workflows.",
      impact: "Streamlined vulnerability assessment and risk management.",
      tech: ["React", "TypeScript", "NestJS", "PostgreSQL"],
      gradient: "from-zinc-800 via-zinc-900 to-black",
      image: "/VulnScope.png",
      link: "https://github.com/Restu4/VulnScope.git",
    },
    {
      title: "Corporate Network",
      subtitle: "Enterprise Network Infrastructure Design",
      description: "Three-story network with dual-ISP redundancy and firewall protection.",
      problem: "Growing companies need scalable, redundant network architecture across multiple floors.",
      solution: "Designed multi-floor network with dual-ISP redundancy and centralized security.",
      impact: "High-availability infrastructure with fault tolerance and secure connectivity.",
      tech: ["Cisco Packet Tracer", "Microsoft Visio"],
      gradient: "from-zinc-800 via-zinc-900 to-black",
      image: "/Corporate-Network.png",
      badge: "Design Document",
    },
  ],
};

export const experience: Experience[] = [
  {
    role: "JavaScript Developer",
    company: "Inspiration Factory Foundation",
    period: "Nov 2025 – Apr 2026",
    shortDescription: "Developed and optimized full-stack web applications while ensuring performance, stability, and a seamless user experience through modern web technologies.",
    bullets: [
      "Developed and maintained full-stack features using NestJS, Next.js, and PostgreSQL.",
      "Built responsive and user-friendly interfaces with Tailwind CSS.",
      "Improved system stability by resolving bugs and optimizing application performance.",
    ],
  },
  {
    role: "Quality Assurance",
    company: "Dibimbing.id",
    period: "Nov 2025 – Mar 2026",
    shortDescription: "Ensured software quality and reliability through structured testing, defect tracking, and collaboration with development teams.",
    bullets: [
      "Executed comprehensive testing scenarios to maintain software quality and stability.",
      "Documented, tracked, and verified defects using Jira.",
      "Collaborated with developers to validate fixes and improve release quality.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Kilap Global Group",
    period: "Jan 2025 – Feb 2025",
    shortDescription: "Transformed raw business data into actionable insights through data processing, dashboard development, and stakeholder reporting.",
    bullets: [
      "Collected, cleaned, and prepared datasets from multiple sources.",
      "Developed interactive Power BI dashboards for performance monitoring.",
      "Presented analytical findings and recommendations to stakeholders.",
    ],
  },
];

export const skillCategories: Record<string, string[]> = {
  Security: ["Network Security", "Vulnerability Assessment", "Threat Analysis", "Security Tools"],
  Development: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "PHP", "C++"],
  Networking: ["TCP/IP", "Routing", "Firewalls", "Network Design", "Cisco"],
  "Data Analytics": ["PostgreSQL", "MySQL", "Data Analysis", "Visualization", "ETL"],
  Tools: ["Git", "Docker", "REST APIs", "Linux", "CI/CD", "VMware", "Figma", "Wireshark"],
};

export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  image?: string;
  aspectRatio?: string;
  credentialUrl?: string;
  skills?: string[];
}

export const certificates: Certificate[] = [
  {
    slug: "career-awareness-cybersecurity",
    title: "Introduction to Cyber Security and Career Awareness",
    issuer: "Kominfo",
    date: "Aug 2025",
    description:
      "Micro Skill training by KOMDIGI covering fundamental insights into the cybersecurity landscape and professional career paths in the digital industry. Verified by BSrE and BSSN.",
    image: "/cert/carrer Awarness.jpg",
    aspectRatio: "806 / 570",
    skills: ["Cyber Security Fundamentals", "Career Planning", "Industry Insight"],
  },
  {
    slug: "bnsp-computer-network-engineering",
    title: "BNSP Computer and Network Engineering",
    issuer: "SMK Negeri 1 Cipanas",
    date: "May 2024 – May 2027",
    description:
      "Practical exam designing and building network infrastructure for a medium-sized enterprise — topology planning, hardware configuration, IP assignment, and documentation of over 120 devices.",
    image: "/cert/BNSP Computer Network Engineer.jpg",
    aspectRatio: "1240 / 1755",
    skills: ["Network Design", "Hardware Configuration", "IP Planning", "Technical Documentation"],
  },
  {
    slug: "axelbit-junior-network-engineer",
    title: "Axelbit Certified Junior Network Engineer",
    issuer: "Axelbit (PT. Axelerasi Bhinneka Teknologi)",
    date: "Jan 2024",
    description:
      "Intensive training and competency exam in Mikrotik configuration, network topology design, and small-to-medium scale network infrastructure management.",
    image: "/cert/Axelbit.jpg",
    aspectRatio: "1754 / 1241",
    skills: ["Mikrotik", "Network Topology", "Network Infrastructure Management"],
  },
  {
    slug: "data-analysis-fundamental",
    title: "Data Analysis Fundamental",
    issuer: "MySkill",
    date: "Jul 2024",
    description:
      "Intensive training on data cleaning and manipulation using Excel — removing inconsistencies, duplication, and reformatting data for accurate analysis.",
    image: "/cert/Data Analysis Fundamental.jpg",
    aspectRatio: "1500 / 844",
    skills: ["Microsoft Excel", "Data Cleaning", "Data Manipulation"],
  },
  {
    slug: "conditional-if-else",
    title: "Conditional IF-Else",
    issuer: "MySkill",
    date: "Jul 2024",
    description:
      "Training on Conditional IF-ELSE and Data Validation to improve data processing quality, minimize input errors, and accelerate analysis.",
    image: "/cert/IF-Else.jpg",
    aspectRatio: "1500 / 844",
    skills: ["Conditional Logic", "Data Validation", "Data Processing"],
  },
  {
    slug: "principles-of-graphic-design",
    title: "Principles of Graphic Design",
    issuer: "Axioo (PT. Tera Data Indonusa)",
    date: "Oct 2023",
    description:
      "Fundamental principles of graphic design — layout, color, gradients, and professional design terminology for compelling visual communication.",
    image: "/cert/Graphic Design.jpg",
    aspectRatio: "1754 / 1241",
    skills: ["Layout", "Color Theory", "Visual Communication"],
  },
  {
    slug: "computer-maintenance",
    title: "Computer Maintenance",
    issuer: "Axioo (PT. Tera Data Indonusa)",
    date: "Oct 2023 – Oct 2025",
    description:
      "Hardware cleaning, component checks, and thermal paste application for optimal device performance and temperature.",
    image: "/cert/Maintenance.jpg",
    aspectRatio: "1754 / 1241",
    skills: ["Hardware Maintenance", "Thermal Management", "Component Diagnostics"],
  },
  {
    slug: "hardware-fundamental",
    title: "Hardware Fundamental",
    issuer: "Axioo (PT. Tera Data Indonusa)",
    date: "Oct 2023 – Oct 2025",
    description:
      "Main computer components — processor, memory, storage, I/O — and reading hardware specifications for system requirements.",
    image: "/cert/Hardware.jpg",
    aspectRatio: "1754 / 1241",
    skills: ["Computer Components", "Hardware Specification", "System Requirements"],
  },
  {
    slug: "governance-risk-compliance",
    title: "Governance, Risk, and Compliance (GRC)",
    issuer: "Self-Learning",
    date: "Jul 2026",
    description:
      "Explored Governance, Risk, and Compliance (GRC) principles and their role in offensive cybersecurity strategies and organizational security.",
    image: "/cert/GRC.jpg",
    aspectRatio: "1754 / 1170",
    skills: ["Governance", "Risk Management", "Compliance"],
  },
  {
    slug: "open-source-intelligence",
    title: "Open-Source Intelligence (OSINT)",
    issuer: "Self-Learning",
    date: "Jul 2026",
    description:
      "Learned Open-Source Intelligence (OSINT) techniques for gathering, analyzing, and validating publicly available information during security investigations.",
    image: "/cert/OSINT.jpg",
    aspectRatio: "1754 / 1170",
    skills: ["OSINT", "Information Gathering", "Data Validation"],
  },
  {
    slug: "high-severity-bug-anthropic",
    title: "How I Found a High Severity Bug in Anthropic & Earned USD 3700",
    issuer: "Merdeka Siber",
    date: "Jul 2026",
    description:
      "Learned about real-world vulnerability discovery and bug bounty practices through a case study of identifying a high-severity security vulnerability.",
    image: "/cert/Bug.jpg",
    aspectRatio: "1754 / 1170",
    skills: ["Bug Bounty", "Vulnerability Discovery", "Security Research"],
  },
];

export const navItems = ["about", "projects", "experience", "certificates", "skills", "contact"];
