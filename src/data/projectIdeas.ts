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
    overview: string[];
    features: string[];
    techStack: string[];
    learningNotes: string[];
    futureImprovements: string[];
    setup: string[];
  };
  resumeBullets: {
    beginnerFriendly: string[];
    technical: string[];
    concise: string[];
  };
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
    preferredStack: ["Next.js", "Local JSON"],
    focus: "A complete app flow with simple local data modeling.",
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
    preferredStack: ["Next.js", "Mock AI flow"],
    focus: "AI-adjacent product workflows with mocked outputs and strong documentation.",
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
      "A focused dashboard for tracking portfolio projects, screenshots, demo status, and resume bullet readiness.",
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
      overview: [
        "Personal Portfolio Tracker helps CS students organize project proof, progress, and resume notes in one local dashboard.",
        "The app uses fictional project records so a beginner can practice dashboard layout, filtering, and detail views while keeping portfolio details synthetic.",
      ],
      features: [
        "Track fake projects by status, stack, screenshot readiness, and resume bullet readiness.",
        "Preview a selected project with notes, next actions, and portfolio storytelling prompts.",
        "Filter local sample records so users can practice controlled inputs and derived UI state.",
        "Keep every record bundled in the app as synthetic data.",
      ],
      techStack: [
        "Next.js App Router client component for interactive filtering.",
        "Tailwind CSS utility classes for responsive dashboard panels.",
        "Typed TypeScript arrays instead of a database or external service.",
      ],
      learningNotes: [
        "Practice splitting repeated UI into reusable card and list components.",
        "Learn how selected state changes the detail panel without page navigation.",
        "Use fake data boundaries to explain what the app does and does not store.",
      ],
      futureImprovements: [
        "Add local export/import for the synthetic project list.",
        "Create a printable portfolio checklist view.",
        "Add more fake screenshot review states and sorting options.",
      ],
      setup: ["npm install", "npm run dev", "Open the local app in a browser"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built a portfolio tracker that helps students organize fake project notes, screenshots, and resume ideas in one dashboard.",
        "Created filters and project detail panels so users can quickly find which sample projects are ready to improve.",
      ],
      technical: [
        "Built a responsive Next.js dashboard with typed local project records, controlled filters, selected-detail state, and reusable status components.",
        "Designed a project detail workflow for organizing screenshot readiness, demo notes, next actions, and resume bullet drafts from synthetic data.",
      ],
      concise: [
        "Built a responsive portfolio tracking dashboard with typed fake data and filterable project states.",
        "Created reusable project cards and detail panels for portfolio readiness planning.",
      ],
    },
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
      overview: [
        "Study Habit Dashboard helps students review fictional study patterns and plan better weekly coding routines.",
        "The project is intentionally local and fake-data-only, making it useful for practicing dashboard design without collecting real study history.",
      ],
      features: [
        "Summarize fake weekly study time, course focus, and consistency signals.",
        "Display habit trends in readable dashboard sections for quick scanning.",
        "Group fictional sessions by course tag and study type.",
        "Document limitations of synthetic data directly in the README.",
      ],
      techStack: [
        "Next.js for the app shell and interactive page state.",
        "Tailwind CSS for accessible cards, spacing, and responsive grids.",
        "Local TypeScript data for fake sessions, courses, and trend summaries.",
      ],
      learningNotes: [
        "Practice array aggregation for weekly totals and category counts.",
        "Learn how to present numeric summaries without overcomplicating the UI.",
        "Write clear caveats when a portfolio dashboard uses sample data.",
      ],
      futureImprovements: [
        "Add more fake weeks to compare trend changes.",
        "Add local-only goal presets for different course loads.",
        "Create a static report view for portfolio screenshots.",
      ],
      setup: ["npm install", "npm run dev", "Review the bundled sample data"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Created a dashboard that shows fake study habits, weekly focus time, and course trends in a clear layout.",
        "Added summary sections that help users understand fictional study patterns at a glance.",
      ],
      technical: [
        "Created a study analytics dashboard using typed local sample data, reusable UI sections, responsive layouts, and derived summary calculations.",
        "Implemented aggregation logic for weekly focus, consistency, and course-specific study patterns without external storage.",
      ],
      concise: [
        "Built a responsive study analytics dashboard with local sample data and reusable sections.",
        "Implemented weekly focus and course trend summaries from synthetic records.",
      ],
    },
  },
  {
    id: "job-application-tracker",
    title: "Job Application Tracker",
    summary:
      "A beginner full-stack style tracker for fake job applications, stages, contacts, and follow-up reminders.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Local JSON"],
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
      overview: [
        "Job Application Tracker organizes fake application records so students can practice building workflow-oriented tools.",
        "The MVP keeps applications, contacts, and follow-up reminders as synthetic local records, making the project safe for portfolio demos.",
      ],
      features: [
        "Group fake applications by stage, follow-up priority, and role type.",
        "Filter fictional roles by status, company notes, and interview progress.",
        "Show detail notes for next steps without storing real contacts.",
        "Document local-only data boundaries in the README.",
      ],
      techStack: [
        "Next.js and React state for the application board.",
        "Tailwind CSS for status columns, filters, and detail panels.",
        "Typed local JSON-style records for fake roles and interview stages.",
      ],
      learningNotes: [
        "Practice modeling workflow stages before building a larger app.",
        "Learn how filters and grouped columns can share one source of truth.",
        "Write product scope notes that explicitly avoid real job-search data.",
      ],
      futureImprovements: [
        "Add local CSV export for fictional applications.",
        "Create fake interview checklist templates.",
        "Add more sample statuses and sorting options.",
      ],
      setup: ["npm install", "npm run dev", "Use local sample applications only"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built a job application tracker using fake records to show application stages, follow-ups, and next steps.",
        "Created filters and grouped columns so users can understand a job-search workflow with synthetic examples.",
      ],
      technical: [
        "Built a job application workflow dashboard with typed synthetic records, stage grouping, priority filters, and selected application details.",
        "Scoped a product-style tracker around local data models, derived grouped views, and explicit privacy boundaries.",
      ],
      concise: [
        "Built a fake job application dashboard with stage grouping and priority filters.",
        "Modeled a local-only workflow tracker with typed synthetic application records.",
      ],
    },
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
      overview: [
        "Resume Project Generator recommends portfolio projects and turns selected ideas into README and resume draft content.",
        "It is built around fake student profiles and local project ideas so beginners can practice recommendation logic, documentation structure, and career storytelling safely.",
      ],
      features: [
        "Recommend ideas by level, stack, career path, and time available.",
        "Show milestones, concepts, expanded README sections, and resume bullet variants.",
        "Provide beginner-friendly, technical, and concise bullet drafts for each selected idea.",
        "Use sample profiles and project data only.",
      ],
      techStack: [
        "Next.js App Router with a client page for filters and selection state.",
        "React useMemo for derived filter options and match scoring.",
        "Tailwind CSS for responsive panels, cards, and readable content hierarchy.",
        "TypeScript sample data stored locally in the repository.",
      ],
      learningNotes: [
        "Practice writing simple scoring rules that are easy to explain in a README.",
        "Learn how structured data can drive multiple output panels from one selected project.",
        "Keep generated career content fake and editable instead of treating it as a real resume source.",
      ],
      futureImprovements: [
        "Add more synthetic profiles for different student goals.",
        "Add local export/download for generated README and resume sections.",
        "Create printable output for sharing a selected project plan.",
        "Add saved comparison presets for common student goals.",
        "Polish the generated GitHub README structure before deployment prep.",
      ],
      setup: ["npm install", "npm run dev", "Select a fake student profile"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built an app that helps CS students choose fake portfolio project ideas based on skill level, tech stack, career path, and available time.",
        "Created README and resume draft sections so beginners can turn a selected project idea into clearer portfolio documentation.",
      ],
      technical: [
        "Built a Next.js project recommendation app with typed local data, controlled filters, match scoring, and selected-output panels for README and resume drafts.",
        "Developed reusable React components that render milestones, concepts, expanded README sections, and multiple resume bullet variants from structured sample data.",
      ],
      concise: [
        "Built a Next.js project recommendation tool with typed fake data and match scoring.",
        "Rendered README drafts and resume bullet variants from selected local project ideas.",
      ],
    },
  },
  {
    id: "flashcard-study-app",
    title: "Flashcard Study App",
    summary:
      "A study tool concept with fake decks, review queues, progress states, and reusable card interactions.",
    skillLevel: "Beginner",
    stack: ["Next.js", "Local JSON"],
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
      overview: [
        "Flashcard Study App helps students practice concepts through fake decks, review states, and progress summaries.",
        "The MVP focuses on frontend state transitions and local data modeling, using bundled sample cards instead of learner history.",
      ],
      features: [
        "Browse fake flashcard decks by topic, difficulty, and review status.",
        "Track review, learning, and mastered states locally in the interface.",
        "Summarize progress using fictional card records.",
        "Explain that no real study data is collected or synced.",
      ],
      techStack: [
        "Next.js for the interactive study flow prototype.",
        "Tailwind CSS for cards, progress indicators, and deck layouts.",
        "Local TypeScript arrays for fake decks, cards, and review states.",
      ],
      learningNotes: [
        "Practice state transitions for review workflows.",
        "Learn how to model deck/card relationships before adding complexity.",
        "Keep learning data synthetic when demonstrating the project publicly.",
      ],
      futureImprovements: [
        "Add local-only deck editing for sample cards.",
        "Create a mock quiz mode from the bundled fake decks.",
        "Add keyboard interactions for card review.",
      ],
      setup: ["npm install", "npm run dev", "Use bundled fake decks"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Designed a flashcard app prototype with fake decks, review states, and progress summaries.",
        "Built reusable study cards so users can practice a learning workflow without saving real study history.",
      ],
      technical: [
        "Designed a flashcard review interface with deck filtering, local progress state transitions, and reusable study components backed by typed synthetic data.",
        "Modeled a learning workflow with fake deck/card relationships, selected review states, and clear local-only data boundaries.",
      ],
      concise: [
        "Designed a flashcard review UI with fake decks and local progress states.",
        "Modeled reusable study components from typed synthetic card data.",
      ],
    },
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
      overview: [
        "API Status Dashboard presents fake service metrics in a dashboard that helps engineering teams triage degraded endpoints.",
        "The project uses mock services, synthetic latency samples, and fictional incident notes so backend concepts can be demonstrated without live infrastructure.",
      ],
      features: [
        "Browse fake services by owner, status, latency tier, and incident severity.",
        "Inspect fictional incident notes, likely causes, and remediation steps.",
        "Summarize uptime and risk signals without live infrastructure.",
        "Show empty and degraded states for reliability-focused UI practice.",
      ],
      techStack: [
        "Next.js for the dashboard shell and endpoint detail views.",
        "TypeScript models for fake services, incidents, owners, and latency samples.",
        "Tailwind CSS for dense operational panels and status labels.",
      ],
      learningNotes: [
        "Practice turning backend health concepts into understandable UI states.",
        "Learn to define mock API contracts before implementing real services.",
        "Document what each synthetic metric represents and what it does not prove.",
      ],
      futureImprovements: [
        "Add more fake incident timelines.",
        "Create local mock JSON endpoint examples for contract documentation.",
        "Add sorting by severity, owner, and latency trend.",
      ],
      setup: ["npm install", "npm run dev", "Use local mock data only"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built a mock API status dashboard that shows fake endpoint health, latency, and incident notes.",
        "Created status cards and detail panels to explain reliability problems using fictional service data.",
      ],
      technical: [
        "Modeled API service health data in TypeScript and built a dashboard for latency, uptime, incident severity, and triage workflows.",
        "Designed reusable status components to communicate reliability risks across multiple synthetic service domains.",
      ],
      concise: [
        "Built a mock API status dashboard with typed health and incident data.",
        "Created reusable status components for fake reliability workflows.",
      ],
    },
  },
  {
    id: "budget-demo-app",
    title: "Budget Demo App",
    summary:
      "A fake personal budget planner with sample transactions, category summaries, and monthly review notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Local JSON"],
    careerPath: "Full-stack",
    timeAvailable: "3-4 weeks",
    impact: "Demonstrates full-stack data modeling, CRUD-ready states, and careful handling of synthetic finance data.",
    milestones: [
      "Create fake wallets, categories, and transactions.",
      "Build summary panels for income, spending, and savings.",
      "Add category filters and transaction detail states.",
      "Write notes explaining that all financial data is synthetic.",
    ],
    concepts: ["Relational modeling", "Form planning", "Aggregate calculations", "Data ethics"],
    readmeDraft: {
      overview: [
        "Budget Demo App helps students practice product patterns with entirely fictional budget records.",
        "It keeps financial examples synthetic and local so the portfolio project demonstrates data modeling and aggregation with fictional money movement.",
      ],
      features: [
        "Summarize fake monthly income, spending, and savings categories.",
        "Filter sample transactions and fictional wallet records.",
        "Show category breakdowns and monthly review notes from synthetic data.",
        "Document privacy boundaries around fake financial examples.",
      ],
      techStack: [
        "Next.js for the dashboard interface.",
        "TypeScript local records for fictional wallets, categories, and transactions.",
        "Tailwind CSS for summary cards, tables, filters, and notes.",
      ],
      learningNotes: [
        "Practice aggregate calculations from transaction-like records.",
        "Learn how to present finance-themed data ethically with clear fake-data labels.",
        "Model relationships between wallets, categories, and transactions locally.",
      ],
      futureImprovements: [
        "Add more synthetic monthly scenarios.",
        "Create local-only chart views for category comparisons.",
        "Add a fake budget goal planner with more synthetic records.",
      ],
      setup: ["npm install", "npm run dev", "Use synthetic budget data only"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built a fake budget dashboard that summarizes fictional spending, categories, and monthly review notes.",
        "Added filters and summary cards to practice finance-style UI without using real financial data.",
      ],
      technical: [
        "Built a budget dashboard concept with synthetic transaction models, category summaries, filterable records, and CRUD-ready UI states.",
        "Implemented aggregate calculations and explicit synthetic-data boundaries for a finance-themed portfolio project with no real account or payment data.",
      ],
      concise: [
        "Built a fake budget dashboard with synthetic transactions and category summaries.",
        "Implemented aggregate calculations with clear local-data boundaries.",
      ],
    },
  },
  {
    id: "ai-readme-helper",
    title: "AI README Helper",
    summary:
      "An AI app concept that turns project notes into README outlines, feature sections, and learning summaries.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Mock AI flow"],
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
      overview: [
        "AI README Helper drafts project documentation from sample project notes and demonstrates an AI-assisted writing workflow.",
        "The app uses fake prompts and mocked generated output, so the README can discuss AI product design without keys, live requests, or submitted user content.",
      ],
      features: [
        "Preview fake prompts and mocked README section outputs.",
        "Score README completeness with a local checklist.",
        "Compare overview, feature, learning, and improvement drafts side by side.",
        "Keep all AI behavior mocked for the MVP.",
      ],
      techStack: [
        "Next.js for the prompt preview and generated-output panels.",
        "Tailwind CSS for writing-focused layouts and quality checklist states.",
        "Local TypeScript fixtures for fake notes, prompts, and generated sections.",
      ],
      learningNotes: [
        "Practice designing an AI workflow before integrating any real model.",
        "Learn how prompt inputs, generated outputs, and evaluation checks relate.",
        "Document mocked behavior clearly so the project is not mistaken for a live AI service.",
      ],
      futureImprovements: [
        "Add more fake prompt examples for different project types.",
        "Create local-only editing states for generated sections.",
        "Add a rubric view for README quality checks.",
      ],
      setup: ["npm install", "npm run dev", "Review fake generated content"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Designed a mocked AI writing helper that turns fake project notes into README draft sections.",
        "Added checklist panels so users can review whether the sample README output is complete and clear.",
      ],
      technical: [
        "Designed an AI-assisted README workflow with fake prompt previews, mocked generated section drafts, and local evaluation checklists.",
        "Scoped an AI app MVP using synthetic content, structured output fixtures, and documented no-API local boundaries.",
      ],
      concise: [
        "Designed a mocked AI README workflow with fake prompts and generated sections.",
        "Built local checklist panels for evaluating synthetic README drafts.",
      ],
    },
  },
  {
    id: "bug-tracker-lite",
    title: "Bug Tracker Lite",
    summary:
      "A lightweight issue tracker with fake bugs, severity labels, owners, and resolution notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "Local JSON"],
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
      overview: [
        "Bug Tracker Lite helps students practice building issue triage software with fake bugs and local workflow states.",
        "The project models severity, ownership, and resolution notes with synthetic records, making it suitable for workflow practice with fictional bug reports.",
      ],
      features: [
        "Organize fake bugs by status, severity, owner, and affected feature.",
        "Inspect issue details, reproduction notes, and resolution summaries.",
        "Filter synthetic bug reports for triage practice.",
        "Plan local-only enhancements without adding services.",
      ],
      techStack: [
        "Next.js for the issue board and selected issue detail view.",
        "TypeScript local fixtures for fake issues, owners, labels, and statuses.",
        "Tailwind CSS for compact workflow columns and severity labels.",
      ],
      learningNotes: [
        "Practice modeling product workflows with clear status transitions.",
        "Learn how severity and ownership affect issue prioritization.",
        "Use fake bug data so no real product or user reports are exposed.",
      ],
      futureImprovements: [
        "Add local-only issue creation for sample bugs.",
        "Create a fake changelog generated from resolved issues.",
        "Add saved filter presets for triage screenshots.",
      ],
      setup: ["npm install", "npm run dev", "Use bundled fake issue data"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Created a bug tracker prototype with fake bug reports, severity labels, owners, and resolution notes.",
        "Built triage columns and filters so users can practice organizing issues in a product workflow.",
      ],
      technical: [
        "Created a lightweight bug tracker with typed synthetic issue models, severity filters, triage states, owner metadata, and selected issue details.",
        "Built reusable workflow components for organizing fake bug reports, affected features, reproduction notes, and resolution summaries.",
      ],
      concise: [
        "Created a lightweight bug tracker with fake issues, severity filters, and triage states.",
        "Built reusable workflow components for synthetic bug reports and owner notes.",
      ],
    },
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
      overview: [
        "Dataset Explorer presents fictional datasets with field summaries, saved views, and analysis notes for portfolio storytelling.",
        "It is designed for students who want to demonstrate data tooling and interpretation while keeping every dataset synthetic and local.",
      ],
      features: [
        "Browse sample datasets, fields, metadata summaries, and analysis status.",
        "Preview synthetic insights, caveats, and saved view notes.",
        "Filter fictional datasets by topic, readiness, and analysis type.",
        "Keep every dataset fictional and local.",
      ],
      techStack: [
        "Next.js for the dataset browser and detail panels.",
        "TypeScript models for fictional datasets, columns, caveats, and insights.",
        "Tailwind CSS for readable metadata tables and summary panels.",
      ],
      learningNotes: [
        "Practice describing dataset structure before writing analysis code.",
        "Learn how caveats improve the credibility of data storytelling.",
        "Keep sample data fictional so the portfolio artifact can be shared safely.",
      ],
      futureImprovements: [
        "Add more synthetic dataset examples.",
        "Create local-only chart previews for selected fields.",
        "Add a static notebook-style summary panel.",
      ],
      setup: ["npm install", "npm run dev", "Review fictional dataset records"],
    },
    resumeBullets: {
      beginnerFriendly: [
        "Built a dataset explorer that shows fictional datasets, field summaries, and analysis notes.",
        "Added filters and caveats so users can practice explaining data insights safely.",
      ],
      technical: [
        "Built a dataset exploration interface with typed synthetic metadata, field summaries, filterable saved views, caveats, and insight notes.",
        "Structured a data-tools portfolio project around fictional datasets, clear caveats, and readable local analysis workflows.",
      ],
      concise: [
        "Built a dataset explorer with typed fake metadata, filters, and insight notes.",
        "Structured a data-tools project around synthetic datasets and clear caveats.",
      ],
    },
  },
];
