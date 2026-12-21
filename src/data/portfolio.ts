export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full-Stack" | "AI / ML" | "Data Analytics";
  shortDescription: string;
  problemSolved: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  thumbnailVariant: "pg-made-eazy" | "caption-ai" | "aviation" | "youtube";
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  graduated: string;
  cgpa: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: "Certification" | "Leadership";
  detail?: string;
}

export const PROFILE = {
  brand: "PP.",
  name: "R. Praveen Prakash",
  title: "Software Developer | AI/ML Enthusiast | Full-Stack Developer",
  headline: "Building Intelligent Solutions Through Code, Data & AI.",
  supportingText:
    "Software Developer passionate about creating scalable applications, AI-powered solutions, and meaningful digital experiences.",
  summary:
    "I'm a Computer Science graduate passionate about building intelligent applications, scalable software solutions, and AI-powered products. I enjoy working across frontend, backend, and machine learning technologies to turn ideas into practical digital experiences.",
  cvSummary:
    "Junior Software Developer with a strong foundation in full-stack development, data structures, and problem solving. Experienced in building web applications using React, Spring Boot, and Flask, integrating RESTful APIs, and working with relational and NoSQL databases. Skilled in Python, Java, and JavaScript with hands-on exposure to Agile development, debugging, and collaborative software delivery.",
  location: "Hyderabad, India",
  phone: "+91 9963983504",
  email: "ryakalapraveen4@gmail.com",
  linkedin: "https://www.linkedin.com/in/praveenprakash04",
  github: "https://github.com/praveen01-pr",
  resumePath: "/R_Praveen_Prakash_Resume.pdf",
  resumeFilename: "R_Praveen_Prakash_Resume.pdf",
  languages: ["Telugu", "English", "Hindi"],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages & querying",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Responsive user interfaces",
    skills: ["React", "HTML5", "CSS3", "JavaScript", "Drag & Drop UX"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Server-side services & integration",
    skills: ["Spring Boot", "Flask", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational & NoSQL modeling",
    skills: ["MongoDB", "MySQL"],
  },
  {
    id: "ai-data",
    title: "AI & Data Science",
    subtitle: "Modeling, NLP/vision & analytics",
    skills: [
      "PyTorch",
      "Hugging Face",
      "ViT-GPT2",
      "LoRA (PEFT)",
      "BLIP",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Cleaning",
      "Exploratory Data Analysis (EDA)",
    ],
  },
  {
    id: "tools",
    title: "Tools & Practices",
    subtitle: "Workflow, BI & delivery",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Tableau",
      "SDLC",
      "Agile Development",
      "Debugging & Optimization",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Data Analyst Intern",
    organization: "GPA for Educational Services",
    duration: "Aug 2025 – Jan 2026",
    responsibilities: [
      "Designed and developed interactive dashboards to track key performance indicators (KPIs), enabling data-driven decision making.",
      "Automated data processing and reporting workflows using Python, reducing manual effort and improving efficiency.",
      "Collaborated with cross-functional teams to build web-based reporting solutions for real-time insights.",
      "Performed data validation and testing to ensure accuracy, consistency, and reliability of datasets.",
    ],
    technologies: [
      "Python",
      "Interactive Dashboards",
      "KPI Tracking",
      "Data Validation",
      "Web-Based Reporting",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pg-made-eazy",
    title: "PG Made Eazy",
    category: "Full-Stack",
    shortDescription:
      "A full-stack paying-guest (PG) accommodation discovery, booking, and management platform built with React, Spring Boot, and MongoDB.",
    problemSolved:
      "Simplifies PG accommodation discovery and streamlines booking and user account operations into a reliable end-to-end digital flow.",
    features: [
      "Responsive React frontend for browsing listings and managing bookings",
      "RESTful APIs in Spring Boot connecting frontend and backend services for booking and user account operations",
      "Structured MongoDB schema design covering PG listings, user accounts, and bookings",
      "End-to-end testing and debugging across the complete booking workflow",
    ],
    techStack: ["React", "Spring Boot", "MongoDB", "REST APIs", "Java"],
    liveUrl: "https://p-gmade-eazyyy.vercel.app/",
    thumbnailVariant: "pg-made-eazy",
  },
  {
    id: "caption-ai",
    title: "CaptionAI – AI Image Caption Generator",
    category: "AI / ML",
    shortDescription:
      "An AI-powered image captioning web application combining a LoRA fine-tuned ViT-GPT2 model and a pre-trained BLIP model with a Flask backend.",
    problemSolved:
      "Delivers accessible automatic image captioning while fitting ViT-GPT2 fine-tuning onto a 4 GB GPU through PEFT and memory optimization.",
    features: [
      "Fine-tuned ViT-GPT2 with LoRA (PEFT) on Flickr30k using fp16, gradient checkpointing, and gradient accumulation",
      "Runtime switching between the fine-tuned model and a pre-trained BLIP model with automatic fallback",
      "Drag-and-drop HTML, CSS, and JavaScript upload UI with file type/size validation and clear error messages",
      "Data preparation and evaluation scripts supporting SacreBLEU and ROUGE-L metrics",
    ],
    techStack: [
      "Python",
      "Flask",
      "PyTorch",
      "Hugging Face",
      "ViT-GPT2",
      "LoRA (PEFT)",
      "BLIP",
    ],
    liveUrl: "https://caption-ai-alpha.vercel.app/",
    githubUrl: "https://github.com/praveen01-pr/ImageCaption",
    thumbnailVariant: "caption-ai",
  },
  {
    id: "aviation-crash-analytics",
    title: "Aviation Crash Data Analytics",
    category: "Data Analytics",
    shortDescription:
      "An analytical and machine learning project exploring historical aviation accident records through data cleaning, EDA, visualization, and predictive modelling.",
    problemSolved:
      "Transforms raw, noisy aviation incident records into structured exploratory insights and predictive models.",
    features: [
      "Systematic data cleaning and preprocessing of historical aviation accident datasets",
      "Exploratory Data Analysis (EDA) to uncover incident patterns and contributing factors",
      "Data visualizations communicating trends across operational and historical dimensions",
      "Predictive modelling pipeline built on cleaned analytical features",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "EDA",
      "Machine Learning",
    ],
    thumbnailVariant: "aviation",
  },
  {
    id: "youtube-analytics-dashboard",
    title: "YouTube Analytics Dashboard",
    category: "Data Analytics",
    shortDescription:
      "A data analytics solution using Python and Tableau to clean raw YouTube metrics and visualize channel performance and audience engagement.",
    problemSolved:
      "Eliminates repetitive manual spreadsheet cleanup by automating recurring data preparation and surfacing views and engagement KPIs in Tableau.",
    features: [
      "Interactive Tableau dashboards tracking views, engagement, and performance trends",
      "Python data processing and cleaning pipeline for raw analytics datasets",
      "Automated recurring reporting workflows to improve efficiency and reduce manual effort",
    ],
    techStack: ["Python", "Pandas", "Tableau", "Data Cleaning", "Automation"],
    thumbnailVariant: "youtube",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering (Data Science)",
    institution: "Malla Reddy University",
    location: "Hyderabad, India",
    duration: "2022 – 2026",
    graduated: "May 2026",
    cgpa: "8.7",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    category: "Certification",
  },
  {
    title: "Data Analytics",
    issuer: "IBM",
    category: "Certification",
  },
  {
    title: "Design and Analysis of Algorithms",
    issuer: "NPTEL",
    category: "Certification",
  },
];

export const LEADERSHIP: CertificationItem[] = [
  {
    title: "Secretary, University Technical Club",
    issuer: "Malla Reddy University",
    category: "Leadership",
    detail:
      "Organized technical events, workshops, and coordinated student participation.",
  },
  {
    title: "Board Member, University Hackathon",
    issuer: "Malla Reddy University",
    category: "Leadership",
    detail: "Contributed to planning, evaluation, and event execution.",
  },
];
