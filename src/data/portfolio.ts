/**
 * Single Source of Truth for Dakshita Purbiya's Portfolio.
 * Update projects, repository links, coding profiles, academic scores, and theme defaults here.
 */

export type ThemeVariant = 'obsidian' | 'midnight' | 'editorial';
export type ProjectLayoutVariant = 'detailed' | 'compact';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  leetcode: string; // Add your full LeetCode profile URL when ready
  hackerrank: string; // Add your full HackerRank profile URL when ready
}

export interface SkillCategory {
  category: string;
  tag: string;
  items: string[];
}

export interface ProjectArchitectureNode {
  label: string;
  sublabel: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  context: string;
  domain: string;
  theme?: string;
  description: string;
  features: string[];
  technologies: string[];
  contribution?: string;
  repoUrl?: string; // Add direct repository URL when public
  liveUrl?: string; // Add live demo URL if deployed
  architecture: {
    summary: string;
    nodes: ProjectArchitectureNode[];
  };
}

export interface CodingActivityConfig {
  problemsSolved: string;
  languagesPracticed: string;
  codingAchievements: string;
  githubActivityNote: string;
}

export interface LeadershipItem {
  id: string;
  year: string;
  role: string;
  organization: string;
  type: 'Leadership' | 'Anchoring' | 'Recognition';
  description: string;
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  currentStanding: string;
  metrics: {
    label: string;
    value: string;
    note?: string;
  }[];
  editableNote: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const THEME_VARIANTS: {
  id: ThemeVariant;
  label: string;
  swatch: string;
  mode: 'Dark' | 'Light';
}[] = [
  { id: 'obsidian', label: 'Obsidian Cyan', swatch: '#38BDF8', mode: 'Dark' },
  { id: 'midnight', label: 'Midnight Violet', swatch: '#8B94FF', mode: 'Dark' },
  { id: 'editorial', label: 'Editorial Paper', swatch: '#1E466E', mode: 'Light' },
];

export const PORTFOLIO_DATA = {
  meta: {
    name: 'Dakshita Purbiya',
    initials: 'DP',
    location: 'Bhopal, India',
    standing: '2nd Year · B.Tech CSE (AI & ML)',
    goal: 'Aspiring AI Engineer',
    availability: 'Open to learning opportunities and collaborations.',
    formEndpoint: '', // Optional: paste a Formspree / Web3Forms endpoint
  },

  socials: {
    github: 'https://github.com/dakshitapurbiya2-prog',
    linkedin: 'https://www.linkedin.com/in/dakshita-purbiya',
    email: 'dakshitpurbiya2@gmail.com',
    leetcode: '',
    hackerrank: '',
  } satisfies SocialLinks,

  hero: {
    heading: "Hi, I'm Dakshita Purbiya.",
    subheading:
      'Building intelligent solutions, exploring AI, and turning ideas into working products.',
    intro:
      "I'm a 2nd-year B.Tech AI & ML student working toward becoming an AI Engineer—passionate about software development, artificial intelligence, and solving practical problems through technology. I enjoy building projects, exploring new technologies, and continuously improving my problem-solving skills.",
    portraitSrc: '/images/dakshita-portrait.jpg',
    portraitAlt: 'Portrait of Dakshita Purbiya in a tailored black blazer',
    terminalLines: [
      { key: 'year', value: '2nd Year B.Tech (2025–2029)' },
      { key: 'track', value: 'CSE — Artificial Intelligence & ML' },
      { key: 'goal', value: 'AI Engineering & Applied Systems' },
      { key: 'core', value: 'Python · PyTorch · Transformers · FastAPI' },
    ],
  },

  about: {
    lead: 'I am a 2nd-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Bansal Institute of Science and Technology, Bhopal, building my foundation toward a career as an AI Engineer.',
    body: 'I believe in learning by building, experimenting, and improving through real-world challenges. From hackathon prototypes to end-to-end Python applications, I focus on understanding core concepts deeply and shipping clean, functional systems.',
    interests: [
      'Artificial Intelligence and Machine Learning',
      'Python development',
      'Problem-solving and Data Structures',
      'Natural Language Processing',
      'Computer Vision',
      'Building practical software applications',
    ],
  },

  skills: [
    {
      category: 'Programming',
      tag: 'CORE',
      items: ['Python', 'C++', 'SQL', 'OOP'],
    },
    {
      category: 'AI / ML',
      tag: 'INTELLIGENCE',
      items: ['Machine Learning', 'NLP', 'Computer Vision', 'Transformers', 'PyTorch'],
    },
    {
      category: 'Development',
      tag: 'SYSTEMS',
      items: ['FastAPI', 'Streamlit', 'React Native', 'SQLite'],
    },
    {
      category: 'Tools',
      tag: 'WORKFLOW',
      items: ['Git', 'GitHub', 'VS Code', 'Anaconda'],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'geolens-ai',
      number: '01',
      title: 'GeoLens-AI',
      context: 'Smart India Hackathon 2026 | Team 404 Found',
      domain: 'Vision-Language AI',
      theme: 'Space Technology',
      description:
        'An AI-powered Vision-Language Assistant that allows users to analyze satellite images using natural-language queries.',
      features: [
        'Satellite image interpretation',
        'Object detection',
        'Change detection',
        'Natural-language interaction with satellite imagery',
      ],
      technologies: ['Python', 'FastAPI', 'PyTorch', 'Computer Vision', 'Transformers', 'AI/ML'],
      architecture: {
        summary:
          'Users query satellite imagery in natural language instead of manually selecting separate vision analysis tools.',
        nodes: [
          {
            label: 'Input Layer',
            sublabel: 'Satellite Imagery + NL Query',
            detail: 'Accepts multi-temporal or single satellite frames paired with a natural-language user prompt.',
          },
          {
            label: 'Vision-Language Core',
            sublabel: 'PyTorch & Transformers',
            detail: 'Aligns visual embeddings with user intent to route and ground reasoning across spatial regions.',
          },
          {
            label: 'CV Analysis',
            sublabel: 'Object & Change Detection',
            detail: 'Performs targeted object identification and scene-level change detection over the queried area.',
          },
          {
            label: 'API Response',
            sublabel: 'FastAPI Structured Output',
            detail: 'Returns structured interpretation results through clean FastAPI endpoints.',
          },
        ],
      },
    },
    {
      id: 'jan-adhikar',
      number: '02',
      title: 'Jan Adhikar',
      context: 'BGI Hackathon 2026 | Team 404 Found',
      domain: 'Multilingual NLP & Civic Tech',
      description:
        'An AI-powered citizen grievance platform designed to automate complaint classification, prioritization, and department routing.',
      features: [
        'Multilingual complaint filing',
        'AI-based complaint classification',
        'Priority-based routing',
        'Real-time complaint tracking',
        'Geospatial heatmaps',
        'Blockchain-based transparency',
      ],
      technologies: [
        'Python',
        'FastAPI',
        'React Native',
        'IndicBERT',
        'spaCy',
        'Hyperledger Fabric',
      ],
      architecture: {
        summary:
          'Connects multilingual mobile grievance filing with automated NLP classification, priority dispatch, and tamper-evident tracking.',
        nodes: [
          {
            label: 'Citizen App',
            sublabel: 'React Native (Multilingual)',
            detail: 'Cross-platform mobile interface supporting multilingual complaint intake and real-time status tracking.',
          },
          {
            label: 'NLP Pipeline',
            sublabel: 'IndicBERT & spaCy Triage',
            detail: 'Extracts entities, classifies grievance categories, and assigns urgency priority automatically.',
          },
          {
            label: 'Routing Engine',
            sublabel: 'FastAPI Priority Dispatch',
            detail: 'Routes categorized complaints to the responsible municipal or civic department.',
          },
          {
            label: 'Visibility & Audit',
            sublabel: 'Heatmaps + Hyperledger Fabric',
            detail: 'Renders geospatial complaint heatmaps while logging status transitions on Hyperledger Fabric.',
          },
        ],
      },
    },
    {
      id: 'student-insight',
      number: '03',
      title: 'StudentInsight',
      context: 'Student Academic Performance Analytics System',
      domain: 'Document Processing & Analytics',
      description:
        'A web-based platform that automates marksheet PDF processing and provides academic performance insights.',
      features: [
        'Automated marksheet PDF processing',
        'Marks extraction',
        'Subject-wise performance analysis',
        'Student progress tracking',
        'Class performance dashboards',
      ],
      technologies: ['Python', 'Streamlit', 'FastAPI', 'SQLite', 'Pandas', 'Plotly'],
      contribution: 'PDF Processing and Marks Extraction',
      architecture: {
        summary:
          'Converts unstructured marksheet PDFs into clean relational records powering subject and class-level dashboards.',
        nodes: [
          {
            label: 'Document Ingestion',
            sublabel: 'Marksheet PDF Upload',
            detail: 'Ingests student marksheet PDF files for automated batch or single-document parsing.',
          },
          {
            label: 'Extraction Module',
            sublabel: 'Python PDF Parsing',
            detail: 'Extracts subject names, credits, and marks reliably into structured tabular records.',
          },
          {
            label: 'Backend & Store',
            sublabel: 'FastAPI + SQLite',
            detail: 'Persists parsed student records and exposes query endpoints for analytics views.',
          },
          {
            label: 'Analytics UI',
            sublabel: 'Pandas + Streamlit / Plotly',
            detail: 'Visualizes subject-wise trends, student progression, and class performance dashboards.',
          },
        ],
      },
    },
  ] as ProjectItem[],

  problemSolving: {
    heading: 'Beyond Building, I Solve.',
    description:
      'I regularly practice programming and problem-solving through LeetCode and HackerRank.',
    activity: {
      problemsSolved: '— (Ready to update)',
      languagesPracticed: '— (Ready to update)',
      codingAchievements: '— (Ready to update)',
      githubActivityNote:
        'Placeholder contribution grid — connect live data or record milestones in src/data/portfolio.ts.',
    } satisfies CodingActivityConfig,
  },

  leadership: {
    intro:
      'I believe technical skills are important, but communication and leadership matter too.',
    strengths: ['Public Speaking', 'Teamwork', 'Leadership', 'Communication'],
    items: [
      {
        id: 'english-club',
        year: 'Current',
        role: 'Joint Secretary, English Club',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Leadership',
        description:
          'Coordinating club initiatives, peer communication sessions, and student literary activities across campus.',
      },
      {
        id: 'bansal-utsav-2026',
        year: '2026',
        role: 'Anchor — Bansal Utsav 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Hosted stage proceedings and guided audience engagement during the annual cultural and institutional celebration.',
      },
      {
        id: 'kavya-diwas-2026',
        year: '2026',
        role: 'Anchor — Kavya Diwas 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Anchored the campus poetry and literary event, introducing speakers and maintaining event flow.',
      },
      {
        id: 'fdp-2026',
        year: '2026',
        role: 'Anchor — Faculty Development Programme 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Facilitated formal academic sessions and stage introductions for participating faculty and guests.',
      },
      {
        id: 'kavya-diwas-2025',
        year: '2025',
        role: 'Third Prize — Kavya Diwas 2025',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Recognition',
        description:
          'Awarded Third Prize at Kavya Diwas 2025 for presentation and expressive communication.',
      },
    ] satisfies LeadershipItem[],
  },

  education: {
    degree: 'B.Tech — Computer Science Engineering (AI & ML)',
    institution: 'Bansal Institute of Science and Technology',
    location: 'Bhopal',
    duration: '2025–2029',
    currentStanding: '2nd Year Undergraduate',
    metrics: [
      { label: 'Semester 2 SGPA', value: '8.19' },
      { label: 'CGPA', value: '7.75', note: 'As recorded in resume' },
    ],
    editableNote:
      'Academic performance metrics are maintained in src/data/portfolio.ts for easy semester-by-semester updates.',
  } satisfies EducationRecord,

  certifications: [
    {
      title: 'CS50 Introduction to Programming with Python',
      issuer: 'Harvard University',
    },
    {
      title: 'C Programming for Beginners',
      issuer: 'Scholar',
    },
    {
      title: 'Preparing and Delivering Presentations',
      issuer: 'Saylor',
    },
    {
      title: 'Decision Making',
      issuer: 'Saylor',
    },
  ] satisfies CertificationItem[],

  contact: {
    heading: "Have an idea? Let's build something meaningful.",
    subtext:
      'Whether you want to collaborate on an AI/ML build, discuss software engineering, or connect around student developer opportunities, feel free to reach out.',
  },
};
