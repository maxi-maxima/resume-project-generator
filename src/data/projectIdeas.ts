export type SkillLevel = "Beginner" | "Intermediate";

export type CareerPath =
  | "Frontend"
  | "Backend"
  | "Full-stack"
  | "Career tools"
  | "AI apps"
  | "Data tools";

export type TimeAvailable = "1-2 weeks" | "2-3 weeks" | "2-4 weeks" | "3-4 weeks";

export type StudentProfile = {
  id: string;
  name: string;
  skillLevel: SkillLevel;
  careerPath: CareerPath;
  timeAvailable: "2 weeks" | "3 weeks" | "4 weeks";
  preferredStack: string[];
  focus: string;
};

export type ProjectIdea = {
  id: string;
  title: string;
  summary: string;
  skillLevel: SkillLevel;
  stack: string[];
  careerPath: CareerPath;
  timeAvailable: TimeAvailable;
  impact: string;
  milestones: string[];
  concepts: string[];
  readmeDraft: {
    overview: string;
    features: string[];
    setup: string[];
  };
  resumeBullets: string[];
};

export const studentProfiles: StudentProfile[] = [
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    skillLevel: "Beginner",
    careerPath: "Frontend",
    timeAvailable: "2 weeks",
    preferredStack: ["Next.js", "Tailwind"],
    focus: "Polished UI work with clear portfolio screenshots.",
  },
  {
    id: "maya-patel",
    name: "Maya Patel",
    skillLevel: "Beginner",
    careerPath: "Full-stack",
    timeAvailable: "4 weeks",
    preferredStack: ["Next.js", "Supabase"],
    focus: "A complete app flow with simple data modeling.",
  },
  {
    id: "chris-nguyen",
    name: "Chris Nguyen",
    skillLevel: "Intermediate",
    careerPath: "Backend",
    timeAvailable: "3 weeks",
    preferredStack: ["Node.js", "PostgreSQL"],
    focus: "API contracts, reliability, and backend-facing dashboards.",
  },
  {
    id: "alex-rivera",
    name: "Alex Rivera",
    skillLevel: "Intermediate",
    careerPath: "AI apps",
    timeAvailable: "4 weeks",
    preferredStack: ["Next.js", "OpenAI API"],
    focus: "AI-adjacent product workflows with strong documentation.",
  },
  {
    id: "sam-brooks",
    name: "Sam Brooks",
    skillLevel: "Beginner",
    careerPath: "Data tools",
    timeAvailable: "2 weeks",
    preferredStack: ["Python", "SQLite"],
    focus: "Small data tools that explain insights clearly.",
  },
];

export const projectIdeas: ProjectIdea[] = [
  {
    id: "personal-portfolio-tracker",
    title: "Personal Portfolio Tracker",
    summary:
      "A focused dashboard for tracking portfolio projects, screenshots, deployment status, and resume bullet readiness.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Tailwind"],
    careerPath: "Frontend",
    timeAvailable: "1-2 weeks",
    impact: "Shows clean UI composition, state management, and practical portfolio organization.",
    milestones: [
      "Create sample portfolio project records.",
      "Build cards for status, stack, and next action.",
      "Add filters for readiness and project type.",
      "Draft a responsive detail view for screenshots and bullets.",
    ],
    concepts: ["Component composition", "Controlled filters", "Responsive grids", "Visual hierarchy"],
    readmeDraft: {
      overview:
        "Personal Portfolio Tracker helps CS students organize project proof, progress, and resume notes in one local dashboard.",
      features: [
        "Track sample projects by status, stack, and readiness.",
        "Preview project details with notes and next steps.",
        "Keep the workflow local with synthetic data.",
      ],
      setup: ["npm install", "npm run dev", "Open the local app in a browser"],
    },
    resumeBullets: [
      "Built a responsive portfolio tracking dashboard with typed sample data and filterable project states.",
      "Designed a project detail workflow for organizing screenshots, deployment notes, and resume bullet drafts.",
    ],
  },
  {
    id: "study-habit-dashboard",
    title: "Study Habit Dashboard",
    summary:
      "A visual study planner that summarizes fake weekly habits, course focus areas, and consistency trends.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Tailwind"],
    careerPath: "Frontend",
    timeAvailable: "1-2 weeks",
    impact: "Highlights frontend polish, dashboard layout, and readable synthetic metrics.",
    milestones: [
      "Model fake study sessions and course tags.",
      "Create summary cards for focus time and consistency.",
      "Build trend sections for weekly study habits.",
      "Add empty states and a README methodology note.",
    ],
    concepts: ["Dashboard layout", "Data presentation", "Array aggregation", "Accessibility"],
    readmeDraft: {
      overview:
        "Study Habit Dashboard helps students review fictional study patterns and plan better weekly coding routines.",
      features: [
        "Summarize fake weekly study time and course focus.",
        "Display habit trends in readable dashboard sections.",
        "Document limitations of synthetic data.",
      ],
      setup: ["npm install", "npm run dev", "Review the bundled sample data"],
    },
    resumeBullets: [
      "Created a study analytics dashboard using local sample data, reusable UI sections, and responsive layouts.",
      "Implemented summary calculations for weekly focus, consistency, and course-specific study patterns.",
    ],
  },
  {
    id: "job-application-tracker",
    title: "Job Application Tracker",
    summary:
      "A beginner full-stack style tracker for fake job applications, stages, contacts, and follow-up reminders.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Supabase"],
    careerPath: "Full-stack",
    timeAvailable: "2-3 weeks",
    impact: "Demonstrates full-stack product thinking while staying safely on local fake data for this MVP.",
    milestones: [
      "Create sample applications and interview stages.",
      "Build a status board grouped by application stage.",
      "Add filters for role type and follow-up priority.",
      "Draft future persistence notes without adding a database.",
    ],
    concepts: ["Data modeling", "Status workflows", "Filtering", "Product scoping"],
    readmeDraft: {
      overview:
        "Job Application Tracker organizes fake application records so students can practice building workflow-oriented tools.",
      features: [
        "Group applications by stage and follow-up priority.",
        "Filter fake roles by type, status, and company notes.",
        "Document future database improvements separately.",
      ],
      setup: ["npm install", "npm run dev", "Use local sample applications only"],
    },
    resumeBullets: [
      "Built a job application workflow dashboard with typed records, stage grouping, and priority filters.",
      "Scoped a full-stack-ready product while keeping the MVP backed by local synthetic data.",
    ],
  },
  {
    id: "resume-project-generator",
    title: "Resume Project Generator",
    summary:
      "A project recommendation tool that helps students choose resume-worthy builds and draft portfolio documentation.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Tailwind"],
    careerPath: "Career tools",
    timeAvailable: "2-3 weeks",
    impact: "Connects project planning directly to resume outcomes, README structure, and learning milestones.",
    milestones: [
      "Create sample student needs and project idea records.",
      "Build project filtering and recommendation highlights.",
      "Render README sections from local templates.",
      "Generate resume bullet drafts from selected ideas.",
    ],
    concepts: ["Recommendation scoring", "Structured content", "Derived state", "Career storytelling"],
    readmeDraft: {
      overview:
        "Resume Project Generator recommends portfolio projects and turns selected ideas into README and resume draft content.",
      features: [
        "Recommend ideas by level, stack, path, and time available.",
        "Show milestones, concepts, README sections, and resume bullets.",
        "Use sample profiles and project data only.",
      ],
      setup: ["npm install", "npm run dev", "Select a fake student profile"],
    },
    resumeBullets: [
      "Built a project recommendation app using Next.js and Tailwind to help CS students choose portfolio projects based on skill level, stack, and time available.",
      "Developed a filterable project recommendation interface with reusable UI components, structured sample data, and generated README/resume draft outputs.",
    ],
  },
  {
    id: "flashcard-study-app",
    title: "Flashcard Study App",
    summary:
      "A study tool concept with fake decks, review queues, progress states, and reusable card interactions.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Supabase"],
    careerPath: "Full-stack",
    timeAvailable: "2-4 weeks",
    impact: "Shows how a simple learning product can grow into a full-stack app without expanding this MVP.",
    milestones: [
      "Create sample decks and cards.",
      "Build review and mastered states.",
      "Add deck filters and progress summaries.",
      "Document future persistence plans.",
    ],
    concepts: ["State transitions", "CRUD planning", "Progress modeling", "Reusable components"],
    readmeDraft: {
      overview:
        "Flashcard Study App helps students practice concepts through fake decks, review states, and progress summaries.",
      features: [
        "Browse sample flashcard decks by topic.",
        "Track review status and mastered cards locally.",
        "Summarize progress without storing real study data.",
      ],
      setup: ["npm install", "npm run dev", "Use bundled fake decks"],
    },
    resumeBullets: [
      "Designed a flashcard review interface with deck filtering, local progress states, and reusable study components.",
      "Modeled a full-stack-ready learning workflow using synthetic data and clear future persistence boundaries.",
    ],
  },
  {
    id: "api-status-dashboard",
    title: "API Status Dashboard",
    summary:
      "A mock operations dashboard for monitoring fake API endpoints, latency trends, incidents, and owner notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Node.js"],
    careerPath: "Backend",
    timeAvailable: "2-3 weeks",
    impact: "Highlights backend fluency through API contracts, status modeling, and reliability thinking.",
    milestones: [
      "Define mock services, uptime status, and latency samples.",
      "Create endpoint cards with status and owner metadata.",
      "Add incident detail views with likely root causes.",
      "Write README documentation for status assumptions.",
    ],
    concepts: ["API design", "Data modeling", "Observability basics", "Error states"],
    readmeDraft: {
      overview:
        "API Status Dashboard presents fake service metrics in a dashboard that helps engineering teams triage degraded endpoints.",
      features: [
        "Browse services by owner, status, and latency tier.",
        "Inspect incident notes and expected remediation steps.",
        "Summarize uptime and risk signals without live infrastructure.",
      ],
      setup: ["npm install", "npm run dev", "Use local mock data only"],
    },
    resumeBullets: [
      "Modeled API service health data in TypeScript and built a dashboard for latency, uptime, and incident triage workflows.",
      "Designed reusable status components to communicate reliability risks across multiple fake service domains.",
    ],
  },
  {
    id: "budget-demo-app",
    title: "Budget Demo App",
    summary:
      "A fake personal budget planner with sample transactions, category summaries, and monthly review notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Supabase"],
    careerPath: "Full-stack",
    timeAvailable: "3-4 weeks",
    impact: "Demonstrates full-stack data modeling, CRUD-ready states, and careful handling of synthetic finance data.",
    milestones: [
      "Create fake accounts, categories, and transactions.",
      "Build summary panels for income, spending, and savings.",
      "Add category filters and transaction detail states.",
      "Write notes explaining that all financial data is synthetic.",
    ],
    concepts: ["Relational modeling", "Form planning", "Aggregate calculations", "Data ethics"],
    readmeDraft: {
      overview:
        "Budget Demo App helps students practice full-stack product patterns with entirely fictional budget records.",
      features: [
        "Summarize fake monthly spending by category.",
        "Filter sample transactions and account records.",
        "Document future persistence without using real financial data.",
      ],
      setup: ["npm install", "npm run dev", "Use synthetic budget data only"],
    },
    resumeBullets: [
      "Built a budget dashboard concept with synthetic transaction models, category summaries, and CRUD-ready UI states.",
      "Implemented aggregate calculations and clear synthetic-data boundaries for a finance-themed portfolio project.",
    ],
  },
  {
    id: "ai-readme-helper",
    title: "AI README Helper",
    summary:
      "An AI app concept that turns project notes into README outlines, feature sections, and learning summaries.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "OpenAI API"],
    careerPath: "AI apps",
    timeAvailable: "2-3 weeks",
    impact: "Signals AI product thinking and prompt workflow design without making live API calls in this local MVP.",
    milestones: [
      "Create fake project notes and README outputs.",
      "Build prompt preview and generated section panels.",
      "Add quality checklist states for README completeness.",
      "Document future API integration boundaries.",
    ],
    concepts: ["Prompt design", "Content generation workflow", "Evaluation checklists", "AI product scoping"],
    readmeDraft: {
      overview:
        "AI README Helper drafts project documentation from sample project notes and demonstrates an AI-assisted writing workflow.",
      features: [
        "Preview fake prompts and generated README sections.",
        "Score README completeness with a local checklist.",
        "Keep API behavior mocked for the MVP.",
      ],
      setup: ["npm install", "npm run dev", "Review fake generated content"],
    },
    resumeBullets: [
      "Designed an AI-assisted README workflow with prompt previews, generated section drafts, and local evaluation checklists.",
      "Scoped an AI app MVP using synthetic content and documented future API integration boundaries.",
    ],
  },
  {
    id: "bug-tracker-lite",
    title: "Bug Tracker Lite",
    summary:
      "A lightweight issue tracker with fake bugs, severity labels, owners, and resolution notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Supabase"],
    careerPath: "Full-stack",
    timeAvailable: "3-4 weeks",
    impact: "Shows product workflow design, issue triage, and full-stack-ready data structures.",
    milestones: [
      "Create sample issues, owners, and severity levels.",
      "Build triage columns for open, investigating, and fixed bugs.",
      "Add filters for severity, owner, and affected feature.",
      "Draft README notes for future database persistence.",
    ],
    concepts: ["Issue workflows", "Kanban state", "Prioritization", "Data relationships"],
    readmeDraft: {
      overview:
        "Bug Tracker Lite helps students practice building issue triage software with fake bugs and local workflow states.",
      features: [
        "Organize fake bugs by status, severity, and owner.",
        "Inspect issue details and resolution notes.",
        "Plan future persistence without adding services.",
      ],
      setup: ["npm install", "npm run dev", "Use bundled fake issue data"],
    },
    resumeBullets: [
      "Created a lightweight bug tracker with severity filters, triage states, and full-stack-ready issue models.",
      "Built reusable workflow components for organizing fake bug reports, owners, and resolution notes.",
    ],
  },
  {
    id: "dataset-explorer",
    title: "Dataset Explorer",
    summary:
      "A data exploration interface for fictional datasets, field summaries, saved views, and insight notes.",
    skillLevel: "Intermediate",
    stack: ["Python", "Next.js"],
    careerPath: "Data tools",
    timeAvailable: "3-4 weeks",
    impact: "Gives data-minded students a portfolio artifact focused on interpretation, tooling, and clean presentation.",
    milestones: [
      "Create fictional datasets and field metadata.",
      "Build dataset overview and column summary panels.",
      "Add filters for dataset type and analysis status.",
      "Write insight notes and caveats for each sample dataset.",
    ],
    concepts: ["Data profiling", "Metadata modeling", "Exploratory analysis", "Insight writing"],
    readmeDraft: {
      overview:
        "Dataset Explorer presents fictional datasets with field summaries, saved views, and analysis notes for portfolio storytelling.",
      features: [
        "Browse sample datasets and metadata summaries.",
        "Preview insights, caveats, and analysis status.",
        "Keep every dataset fictional and local.",
      ],
      setup: ["npm install", "npm run dev", "Review fictional dataset records"],
    },
    resumeBullets: [
      "Built a dataset exploration interface with typed metadata, field summaries, filters, and insight notes.",
      "Structured a data-tools portfolio project around synthetic datasets, clear caveats, and readable analysis workflows.",
    ],
  },
];
