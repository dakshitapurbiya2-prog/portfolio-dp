/**
 * Single Source of Truth for Dakshita Purbiya's Modern Digital Atelier Portfolio.
 */

export type ThemeVariant = 'atelier' | 'ivory';

export interface SocialLinks {
  github: string;
  githubUsername: string;
  linkedin: string;
  email: string;
  leetcode: string;
  hackerrank: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  tag: string;
  summary: string;
  items: {
    name: string;
    projects: string[]; // IDs of projects using this skill
  }[];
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
  team: string;
  contribution: string;
  coverImage: string;
  coverAlt: string;
  problemStatement: string;
  solution: string;
  description: string;
  features: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  architecture: {
    summary: string;
    nodes: ProjectArchitectureNode[];
  };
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
  hackathons: {
    event: string;
    project: string;
    team: string;
    focus: string;
  }[];
  editableNote: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PORTFOLIO_DATA = {
  meta: {
    name: 'Dakshita Purbiya',
    initials: 'DP',
    atelierLabel: 'Modern Digital Atelier',
    location: 'Bhopal, India',
    standing: '2nd Year · B.Tech CSE (AI & ML)',
    goal: 'An AI & ML Developer in Progress',
    availability: 'Open to learning opportunities and collaborations.',
    resumeUrl: '/Dakshita-Purbiya-Resume.pdf',
    formEndpoint: '', // Optional: paste a Formspree / Web3Forms endpoint
  },

  portal: {
    eyebrow: 'Modern Digital Atelier · Future Lab × Heritage Modern',
    quote: 'Beyond the ordinary. Into the possibilities.',
    name: 'DAKSHITA PURBIYA',
    subtitle: 'An AI & ML Developer in Progress.',
    enterLabel: 'ENTER MY WORLD',
    skipLabel: 'Skip intro',
  },

  socials: {
    github: 'https://github.com/dakshitapurbiya2-prog',
    githubUsername: 'dakshitapurbiya2-prog',
    linkedin: 'https://www.linkedin.com/in/dakshita-purbiya',
    email: 'dakshitpurbiya2@gmail.com',
    leetcode: 'https://leetcode.com/u/dakshita2192/',
    hackerrank: 'https://www.hackerrank.com/profile/0112AL251020',
  } satisfies SocialLinks,

  hero: {
    greeting: "Hello, I'm Dakshita.",
    headline: 'Exploring intelligence. Building possibilities.',
    intro:
      "I'm a 2nd-year B.Tech AI & ML student at Bansal Institute of Science and Technology, Bhopal, building practical software systems at the intersection of machine learning, language, and vision. Through hackathons, foundational coursework, and daily problem-solving, I turn curiosity into working products.",
    portraitSrc: '/images/dakshita-portrait.jpg',
    portraitAlt: 'Portrait of Dakshita Purbiya in a tailored black blazer',
    highlights: [
      { label: 'Track', value: 'B.Tech CSE (AI & ML)' },
      { label: 'Year', value: '2nd Year · 2025–2029' },
      { label: 'Focus', value: 'Vision-Language & NLP' },
    ],
  },

  about: {
    lead: 'I am a 2nd-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Bansal Institute of Science and Technology, Bhopal.',
    body: 'I believe in learning by building, experimenting, and improving through real-world challenges. Rather than treating AI as abstract theory, I enjoy wiring models into clean APIs, thoughtful interfaces, and dependable everyday software.',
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
      id: 'programming',
      category: 'Programming',
      tag: 'FOUNDATIONS',
      summary: 'Core languages and object-oriented design used for algorithms and application logic.',
      items: [
        { name: 'Python', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
        { name: 'C++', projects: [] },
        { name: 'SQL', projects: ['student-insight'] },
        { name: 'OOP', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
      ],
    },
    {
      id: 'ai-ml',
      category: 'AI & Machine Learning',
      tag: 'INTELLIGENCE',
      summary: 'Deep learning architectures, transformer models, NLP pipelines, and computer vision.',
      items: [
        { name: 'Machine Learning', projects: ['geolens-ai', 'jan-adhikar'] },
        { name: 'NLP', projects: ['jan-adhikar', 'geolens-ai'] },
        { name: 'Computer Vision', projects: ['geolens-ai'] },
        { name: 'Transformers', projects: ['geolens-ai', 'jan-adhikar'] },
        { name: 'PyTorch', projects: ['geolens-ai'] },
        { name: 'IndicBERT', projects: ['jan-adhikar'] },
        { name: 'spaCy', projects: ['jan-adhikar'] },
      ],
    },
    {
      id: 'development',
      category: 'Development & Frameworks',
      tag: 'SYSTEMS',
      summary: 'APIs, lightweight data interfaces, mobile clients, and embedded relational storage.',
      items: [
        { name: 'FastAPI', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
        { name: 'Streamlit', projects: ['student-insight'] },
        { name: 'Pandas', projects: ['student-insight'] },
        { name: 'Plotly', projects: ['student-insight'] },
        { name: 'React Native', projects: ['jan-adhikar'] },
        { name: 'SQLite', projects: ['student-insight'] },
      ],
    },
    {
      id: 'tools',
      category: 'Developer Tools',
      tag: 'ATELIER',
      summary: 'Version control, local environments, and scientific workspace tooling.',
      items: [
        { name: 'Git', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
        { name: 'GitHub', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
        { name: 'VS Code', projects: ['geolens-ai', 'jan-adhikar', 'student-insight'] },
        { name: 'Anaconda', projects: ['geolens-ai', 'student-insight'] },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'geolens-ai',
      number: '01',
      title: 'GeoLens-AI',
      context: 'Smart India Hackathon 2026',
      domain: 'Vision-Language AI · Space Technology',
      theme: 'Space Technology',
      team: 'Team 404 Found',
      contribution: 'Vision-Language & Satellite Analysis Pipeline',
      coverImage: '/images/cover-geolens.jpg',
      coverAlt: 'Editorial architectural illustration of orbital scan contours and optical aperture for GeoLens-AI',
      problemStatement:
        'Interpreting satellite imagery traditionally requires specialists to manually choose separate remote-sensing and computer-vision tools for each spatial task.',
      solution:
        'Built an AI-powered Vision-Language Assistant that accepts satellite frames paired with natural-language questions, routing queries through a unified PyTorch and Transformer interpretation pipeline.',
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
          'Users query satellite imagery in natural language instead of manually selecting separate analysis tools.',
        nodes: [
          {
            label: 'Input Layer',
            sublabel: 'Satellite Imagery + NL Query',
            detail: 'Accepts satellite imagery frames alongside natural-language user questions.',
          },
          {
            label: 'Vision-Language Core',
            sublabel: 'PyTorch & Transformers',
            detail: 'Grounds natural-language prompts onto visual features for multimodal interpretation.',
          },
          {
            label: 'CV Analysis',
            sublabel: 'Object & Change Detection',
            detail: 'Performs object detection and multi-temporal scene change analysis on queried regions.',
          },
          {
            label: 'API Response',
            sublabel: 'FastAPI Structured Output',
            detail: 'Delivers clear, structured interpretations over FastAPI endpoints.',
          },
        ],
      },
    },
    {
      id: 'jan-adhikar',
      number: '02',
      title: 'Jan Adhikar',
      context: 'BGI Hackathon 2026',
      domain: 'Multilingual NLP & Civic Transparency',
      team: 'Team 404 Found',
      contribution: 'NLP Classification, Priority Triage & Backend Routing',
      coverImage: '/images/cover-janadhikar.jpg',
      coverAlt: 'Editorial architectural illustration of civic arches, steel-blue pathways, and bronze ledger blocks for Jan Adhikar',
      problemStatement:
        'Public grievance portals often require citizens to pick rigid categories in a single language, delaying urgent civic complaints and obscuring department accountability.',
      solution:
        'Designed a multilingual grievance platform combining React Native intake with IndicBERT and spaCy classification, priority-based FastAPI routing, geospatial heatmaps, and Hyperledger Fabric auditability.',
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
          'Connects multilingual citizen reporting with automated NLP triage, spatial heatmaps, and tamper-evident tracking.',
        nodes: [
          {
            label: 'Citizen App',
            sublabel: 'React Native (Multilingual)',
            detail: 'Mobile intake supporting multilingual grievance submissions and real-time status tracking.',
          },
          {
            label: 'NLP Pipeline',
            sublabel: 'IndicBERT & spaCy Triage',
            detail: 'Classifies complaint domain, extracts key entities, and determines priority urgency.',
          },
          {
            label: 'Routing Engine',
            sublabel: 'FastAPI Priority Dispatch',
            detail: 'Dispatches categorized grievances directly to the relevant municipal department.',
          },
          {
            label: 'Visibility & Audit',
            sublabel: 'Heatmaps + Hyperledger Fabric',
            detail: 'Visualizes regional complaint density while anchoring status logs on Hyperledger Fabric.',
          },
        ],
      },
    },
    {
      id: 'student-insight',
      number: '03',
      title: 'StudentInsight',
      context: 'Academic Analytics System',
      domain: 'Document Processing & Analytics',
      team: 'Individual / Academic Build',
      contribution: 'PDF Processing and Marks Extraction',
      coverImage: '/images/cover-studentinsight.jpg',
      coverAlt: 'Editorial architectural illustration of layered warm ivory folios transitioning into bronze analytical grids for StudentInsight',
      problemStatement:
        'Academic marksheets are frequently distributed as unstructured PDFs, forcing manual data entry before faculty or students can analyze subject-wise progress.',
      solution:
        'Built an automated marksheet PDF extraction pipeline feeding structured records into SQLite and FastAPI, surfacing subject-wise and class-level insights via Pandas, Streamlit, and Plotly.',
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
      architecture: {
        summary:
          'Transforms unstructured marksheet PDFs into clean relational tables powering subject and class dashboards.',
        nodes: [
          {
            label: 'Document Ingestion',
            sublabel: 'Marksheet PDF Upload',
            detail: 'Ingests student marksheet PDF files for automated single or batch processing.',
          },
          {
            label: 'Extraction Module',
            sublabel: 'Python PDF Parsing',
            detail: 'Extracts subject names, grades, and marks cleanly into structured tabular datasets.',
          },
          {
            label: 'Backend & Store',
            sublabel: 'FastAPI + SQLite',
            detail: 'Stores normalized academic records in SQLite and serves analytics queries via FastAPI.',
          },
          {
            label: 'Analytics UI',
            sublabel: 'Pandas + Streamlit / Plotly',
            detail: 'Presents subject-wise comparisons, student trajectories, and class dashboards.',
          },
        ],
      },
    },
  ] as ProjectItem[],

  codingJourney: {
    heading: 'Learning never happens on autopilot.',
    description:
      'Consistent problem-solving across data structures, algorithms, and real-world repositories.',
    platforms: [
      {
        id: 'github',
        name: 'GitHub',
        handle: '@dakshitapurbiya2-prog',
        url: 'https://github.com/dakshitapurbiya2-prog',
        role: 'Repositories, hackathon builds & version-controlled experiments',
      },
      {
        id: 'leetcode',
        name: 'LeetCode',
        handle: '@dakshita2192',
        url: 'https://leetcode.com/u/dakshita2192/',
        role: 'Data structures, algorithmic problem-solving & daily practice',
      },
      {
        id: 'hackerrank',
        name: 'HackerRank',
        handle: '0112AL251020',
        url: 'https://www.hackerrank.com/profile/0112AL251020',
        role: 'Structured language tracks in Python, C++ & SQL',
      },
    ],
  },

  leadership: {
    heading: 'Beyond the Screen',
    intro:
      'Technical precision means more when paired with clarity, stage presence, and collaborative leadership.',
    strengths: ['Public Speaking', 'Leadership', 'Teamwork', 'Communication'],
    items: [
      {
        id: 'english-club',
        year: 'Current',
        role: 'Joint Secretary, English Club',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Leadership',
        description:
          'Coordinating club initiatives, student communication workshops, and literary programming across campus.',
      },
      {
        id: 'bansal-utsav-2026',
        year: '2026',
        role: 'Anchor — Bansal Utsav 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Anchored live stage proceedings and guided audience engagement during the institute’s flagship celebration.',
      },
      {
        id: 'kavya-diwas-2026',
        year: '2026',
        role: 'Anchor — Kavya Diwas 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Hosted the campus literary and poetry gathering, introducing speakers and curating event transitions.',
      },
      {
        id: 'fdp-2026',
        year: '2026',
        role: 'Anchor — Faculty Development Programme 2026',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Anchoring',
        description:
          'Led formal academic introductions and stage moderation for faculty participants and guest speakers.',
      },
      {
        id: 'kavya-diwas-2025',
        year: '2025',
        role: 'Third Prize — Kavya Diwas 2025',
        organization: 'Bansal Institute of Science and Technology',
        type: 'Recognition',
        description:
          'Recognized with Third Prize at Kavya Diwas 2025 for expressive delivery and public speaking.',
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
      { label: 'Semester 2 SGPA', value: '8.19', note: 'RGPV University' },
      { label: 'CGPA', value: '7.75', note: 'As recorded in resume' },
    ],
    hackathons: [
      {
        event: 'Smart India Hackathon 2026',
        project: 'GeoLens-AI',
        team: 'Team 404 Found',
        focus: 'Space Technology · Vision-Language AI',
      },
      {
        event: 'BGI Hackathon 2026',
        project: 'Jan Adhikar',
        team: 'Team 404 Found',
        focus: 'Multilingual NLP · Civic Routing',
      },
    ],
    editableNote:
      'Verified undergraduate academic standing & co-curricular records · RGPV University.',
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
    heading: 'Good ideas deserve to be built.',
    subtext:
      'Open to student collaborations, AI & ML experiments, hackathon conversations, and learning opportunities.',
  },
};
