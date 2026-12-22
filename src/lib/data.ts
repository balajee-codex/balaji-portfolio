export type ProjectCategory = "AI" | "Full-Stack" | "Backend" | "Frontend";

export interface Project {
  id: string;
  title: string;
  company: string;
  role: string;
  period: string;
  categories: ProjectCategory[];
  description: string;
  highlights: string[];
  tech: string[];
}

export const heroData = {
  name: "Balaji Kanagarasu",
  role: "Full-Stack Developer",
  tagline: "React.js · Node.js · TypeScript · MongoDB",
  location: "Chennai, Tamil Nadu, India",
  availability: "Immediate Joiner",
  openTo: ["Chennai", "Bengaluru", "Coimbatore", "Remote"],
  intro:
    "Full-Stack Developer with 3.8 years of experience building web applications across campaign automation, shipping data pipelines, government service portals and AI-assisted editorial tools — from React interfaces and REST APIs to background jobs, real-time features and AWS integrations.",
  resumePath: "/Balaji-Kanagarasu-Resume.pdf",
};

export const aboutText =
  "I work across the full stack: React.js and TypeScript interfaces, Node.js and Express.js services, MongoDB and PostgreSQL data layers, BullMQ background jobs and Socket.io real-time updates, with working experience integrating AWS services such as Lambda, API Gateway, S3, Cognito, CloudWatch and Bedrock.";

export const strengths = [
  {
    title: "End-to-end delivery",
    description:
      "Features taken from React interface through Node.js/Express APIs to MongoDB or SQL databases.",
  },
  {
    title: "Async & real-time systems",
    description:
      "Background job processing with BullMQ and Redis, plus live product updates with Socket.io.",
  },
  {
    title: "Data pipelines",
    description:
      "Scheduled ETL and ingestion jobs, including DynamoDB modelling with global secondary indexes.",
  },
  {
    title: "AI integration",
    description:
      "Claude AI agents on AWS Bedrock AgentCore, with lean payloads and focused prompt design.",
  },
  {
    title: "Testing & teamwork",
    description:
      "Unit tests with Jest and Vitest, Agile sprints, and mentoring junior engineers.",
  },
  {
    title: "Secure access",
    description:
      "JWT authentication and role-based access control (RBAC) for product workflows.",
  },
];

export const stats = [
  { value: "3.8 years", label: "Full-stack experience" },
  { value: "50,000+", label: "Monthly shipments processed in Trames pipelines" },
  { value: "5", label: "Production projects across AI, gov, marketing & logistics" },
  { value: "2", label: "Awards at Soft Suave Technologies" },
];

export const skills = [
  {
    category: "Core",
    description: "The stack I build with every day.",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend",
    description: "State, data fetching and responsive UI.",
    items: [
      "Redux",
      "React Query",
      "Tailwind CSS",
      "Bootstrap",
      "SCSS",
      "React Hooks",
      "Context API",
      "Responsive web design",
    ],
  },
  {
    category: "Backend",
    description: "APIs, auth, queues and real-time features.",
    items: [
      "JWT authentication",
      "Role-based access control (RBAC)",
      "Socket.io",
      "BullMQ",
      "Node Cron",
      "Asynchronous job processing",
    ],
  },
  {
    category: "Databases",
    description: "Document, SQL and cache layers.",
    items: [
      "MongoDB with Mongoose",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "DynamoDB",
      "Sequelize (working knowledge)",
    ],
  },
  {
    category: "Cloud & AI integration",
    description: "Integration experience with AWS and Claude AI.",
    items: [
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "Amazon Cognito",
      "CloudWatch",
      "AWS Bedrock",
      "Claude AI",
      "Prompt design",
    ],
  },
  {
    category: "Tools & testing",
    description: "Delivery, testing and integrations.",
    items: [
      "Docker",
      "Git",
      "GitLab CI/CD",
      "Jest",
      "Vitest",
      "Puppeteer",
      "WhatsApp APIs",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "smart-editorial",
    title: "Smart Editorial Operations — AI Newsroom Content Platform",
    company: "Openstellar Global Tech · Client: Presidio",
    role: "Senior Engineer (Contract)",
    period: "Mar 2026 – May 2026",
    categories: ["AI", "Full-Stack", "Frontend"],
    description:
      "Conversational newsroom search, article summarisation and video clip extraction, combining a React/TypeScript interface with Claude AI agents on AWS Bedrock AgentCore.",
    highlights: [
      "Designed editorial search and clipping workflows end to end — UI, agent requests and results shown back to editors.",
      "Kept agent requests lean by pruning redundant payload fields and refining prompt designs.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "AWS Bedrock AgentCore",
      "Strands Framework",
      "Claude AI",
      "Amazon Media Lake",
    ],
  },
  {
    id: "govmod",
    title: "GovMod — Government Services Accelerator Platform",
    company: "Openstellar Global Tech · Client: Presidio",
    role: "Senior Engineer (Contract)",
    period: "May 2026 – Sep 2026",
    categories: ["AI", "Frontend", "Full-Stack"],
    description:
      "Responsive, mobile-first citizen service portals for government workflows including DMV, Tax and Social Services, backed by serverless AWS services.",
    highlights: [
      "Contributed to a plug-in-based architecture with reusable modules shared across service verticals.",
      "Supported an AI-assisted admin portal used to generate service interfaces and connectors.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "AWS Bedrock",
      "Amazon Cognito",
      "API Gateway",
      "AWS Lambda",
      "DynamoDB",
    ],
  },
  {
    id: "campaign-automation",
    title: "Digital Marketing & Campaign Automation",
    company: "Soft Suave Technologies",
    role: "Executive Software Engineer",
    period: "Dec 2024 – Jan 2026",
    categories: ["Full-Stack", "Backend", "Frontend"],
    description:
      "Campaign automation across the full stack: React/TypeScript interfaces, Node/Express services, queued campaign jobs and real-time product updates.",
    highlights: [
      "Redux and React Query for state and data fetching, styled with Tailwind CSS.",
      "Redis and BullMQ queues handling asynchronous campaign jobs outside the request cycle.",
      "Socket.io real-time updates, JWT + RBAC security, and WhatsApp APIs for text, image and video messaging.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Redux",
      "React Query",
      "Tailwind CSS",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Socket.io",
    ],
  },
  {
    id: "trames",
    title: "Trames — Cloud-Based Shipping Management Platform",
    company: "Soft Suave Technologies",
    role: "Executive Software Engineer",
    period: "Nov 2022 – Dec 2023",
    categories: ["Backend", "Full-Stack"],
    description:
      "Automated ETL pipelines ingesting shipment tracking data for 50,000+ monthly shipments into DynamoDB and MongoDB.",
    highlights: [
      "Puppeteer and Node Cron pipelines with DynamoDB global secondary indexes.",
      "AWS S3 document storage and CloudWatch monitoring for pipeline visibility.",
      "Redis used alongside the primary databases in the data layer.",
    ],
    tech: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "DynamoDB",
      "MongoDB",
      "Redis",
      "AWS S3",
      "AWS Lambda",
      "CloudWatch",
      "Node Cron",
      "Puppeteer",
    ],
  },
  {
    id: "hr-pms",
    title: "HR Performance Management System",
    company: "Soft Suave Technologies",
    role: "Executive Software Engineer",
    period: "Oct 2022 – Jan 2026",
    categories: ["Full-Stack", "Frontend"],
    description:
      "HR performance management features including automated report generation, built alongside client deployments across React, Node and MongoDB/SQL.",
    highlights: [
      "Automated report generation for performance workflows.",
      "Unit tests with Jest and Vitest; mentored junior engineers in Agile sprints.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "SQL databases", "Jest", "Vitest"],
  },
];

export const experience = [
  {
    title: "Senior Engineer (Contract)",
    company: "Openstellar Global Tech & Intelligence Pvt. Ltd.",
    client: "Client: Presidio",
    period: "Mar 2026 – Sep 2026",
    location: "Chennai, India",
    details: [
      "Built full-stack features for conversational newsroom search, article summarisation and video clip extraction with React.js, TypeScript and Claude AI agents on AWS Bedrock AgentCore.",
      "Developed responsive, mobile-first citizen service portals (DMV, Tax, Social Services) and contributed to a plug-in-based, reusable-module platform architecture.",
      "Supported an AI-assisted admin portal on AWS Bedrock, Cognito, API Gateway, DynamoDB and Lambda to generate service interfaces and connectors.",
    ],
  },
  {
    title: "Executive Software Engineer",
    company: "Soft Suave Technologies",
    client: null,
    period: "Oct 2022 – Jan 2026",
    location: "Chennai, India",
    details: [
      "Delivered campaign automation end to end: React/TypeScript + Redux/React Query frontends, Node/Express services, MongoDB/PostgreSQL, Redis/BullMQ queues and Socket.io real-time updates.",
      "Built Trames ETL pipelines for 50,000+ monthly shipments using Puppeteer, Node Cron, DynamoDB, MongoDB, S3 and CloudWatch.",
      "Built HR Performance Management System features with automated reports; wrote Jest/Vitest unit tests and mentored junior engineers in Agile teams.",
    ],
  },
];

export const awards = [
  {
    title: "Performance Excellence Award",
    issuer: "Soft Suave Technologies",
    period: "Q1 2025",
  },
  {
    title: "Prompt Presetter Recognition",
    issuer: "Soft Suave Technologies · 13th Annual Meet",
    period: "2025",
  },
];

export const education = [
  {
    degree: "B.E. — Mechanical Engineering",
    institution: "Peri Institute of Technology",
    period: "2018 – 2022",
  },
];

export const contact = {
  email: "ipsbalajee@gmail.com",
  phone: "+91 9787260164",
  phoneHref: "tel:+919787260164",
  linkedin: "https://www.linkedin.com/in/balaji-kanagarasu-b15968239",
  github: "https://github.com/balajee-codex",
  location: "Chennai, Tamil Nadu, India",
};
