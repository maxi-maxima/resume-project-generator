export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type CareerPath =
  | "Frontend"
  | "Backend"
  | "Full-stack"
  | "Data"
  | "AI/ML";

export type TimeAvailable = "Weekend" | "1-2 weeks" | "3-4 weeks";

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

export const projectIdeas: ProjectIdea[] = [
  {
    id: "study-sprint-planner",
    title: "Study Sprint Planner",
    summary:
      "A focused planning app that turns a class syllabus into weekly coding practice goals and review checkpoints.",
    skillLevel: "Beginner",
    stack: ["React", "TypeScript", "Tailwind"],
    careerPath: "Frontend",
    timeAvailable: "Weekend",
    impact: "Shows product thinking, state management, and polished UI execution.",
    milestones: [
      "Create local sample courses and assignment deadlines.",
      "Build filters for course, urgency, and estimated effort.",
      "Render a weekly sprint board with completion states.",
      "Add empty, selected, and completed task states.",
    ],
    concepts: [
      "Component composition",
      "Array filtering",
      "Controlled inputs",
      "Responsive layouts",
    ],
    readmeDraft: {
      overview:
        "Study Sprint Planner helps CS students convert a busy academic week into practical coding sessions, review blocks, and deadline-aware tasks.",
      features: [
        "Filter sample tasks by class, deadline, and effort.",
        "Preview a weekly study plan with milestone status.",
        "Review a summary of concepts practiced per sprint.",
      ],
      setup: ["npm install", "npm run dev", "Open http://localhost:3000"],
    },
    resumeBullets: [
      "Built a responsive React planning dashboard with TypeScript models for courses, assignments, and weekly sprint tasks.",
      "Implemented client-side filtering and selection flows to help students prioritize deadline-driven coding practice.",
    ],
  },
  {
    id: "api-health-console",
    title: "API Health Console",
    summary:
      "A mock operations dashboard for monitoring fake API endpoints, latency trends, incidents, and owner notes.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    careerPath: "Backend",
    timeAvailable: "1-2 weeks",
    impact: "Highlights backend fluency through API contracts, status modeling, and reliability thinking.",
    milestones: [
      "Define mock services, uptime status, and latency samples.",
      "Create endpoint cards with status and owner metadata.",
      "Add incident detail views with likely root causes.",
      "Write README documentation for status assumptions.",
    ],
    concepts: [
      "API design",
      "Data modeling",
      "Observability basics",
      "Error states",
    ],
    readmeDraft: {
      overview:
        "API Health Console presents fake service metrics in a dashboard that helps engineering teams triage degraded endpoints.",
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
    id: "internship-match-lab",
    title: "Internship Match Lab",
    summary:
      "A project recommender that maps sample student interests to internship-style project tracks and preparation tasks.",
    skillLevel: "Intermediate",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    careerPath: "Full-stack",
    timeAvailable: "3-4 weeks",
    impact: "Demonstrates full-stack product structure without requiring auth, storage, or real user data.",
    milestones: [
      "Create fake student profiles and project tracks.",
      "Build match scoring from interests and available time.",
      "Show selected track details and preparation steps.",
      "Draft project-specific README and resume bullets.",
    ],
    concepts: [
      "Scoring algorithms",
      "Derived state",
      "Information architecture",
      "Accessibility",
    ],
    readmeDraft: {
      overview:
        "Internship Match Lab uses local sample profiles to recommend portfolio projects aligned with career goals and available build time.",
      features: [
        "Filter project tracks by skill level, stack, path, and time.",
        "View concept gaps and build milestones for each recommendation.",
        "Generate project documentation and resume bullet drafts.",
      ],
      setup: ["npm install", "npm run dev", "Edit local sample data to add more tracks"],
    },
    resumeBullets: [
      "Created a Next.js recommendation dashboard that maps fake student profiles to project tracks using typed local data.",
      "Built a multi-panel project detail experience covering milestones, concepts, README drafts, and resume bullet generation.",
    ],
  },
  {
    id: "campus-data-story",
    title: "Campus Data Story",
    summary:
      "An analytics-style page that explains fictional campus technology trends with charts, notes, and follow-up questions.",
    skillLevel: "Beginner",
    stack: ["React", "TypeScript", "CSS"],
    careerPath: "Data",
    timeAvailable: "1-2 weeks",
    impact: "Gives data-minded students a portfolio artifact without touching private or real institutional data.",
    milestones: [
      "Create fictional survey results and metric definitions.",
      "Render comparison panels for usage and satisfaction.",
      "Add interpretation notes and caveats.",
      "Create an export-ready README narrative.",
    ],
    concepts: [
      "Data storytelling",
      "Summary statistics",
      "Visual hierarchy",
      "Ethical data use",
    ],
    readmeDraft: {
      overview:
        "Campus Data Story presents a fictional dataset about student technology habits and explains trends through readable dashboard sections.",
      features: [
        "Compare fake survey segments across tools and study habits.",
        "Explain methodology, caveats, and product implications.",
        "Keep all data local and synthetic.",
      ],
      setup: ["npm install", "npm run dev", "Review sample data in TypeScript"],
    },
    resumeBullets: [
      "Built a synthetic-data analytics dashboard that communicates trends, caveats, and recommendations for campus technology use.",
      "Structured TypeScript data models for survey segments, metrics, and narrative insights.",
    ],
  },
  {
    id: "code-review-coach",
    title: "Code Review Coach",
    summary:
      "A local practice tool that shows mock pull request snippets and guides students through review comments.",
    skillLevel: "Advanced",
    stack: ["Next.js", "TypeScript", "React"],
    careerPath: "AI/ML",
    timeAvailable: "3-4 weeks",
    impact: "Signals engineering judgment, evaluation design, and AI-adjacent workflow thinking without calling APIs.",
    milestones: [
      "Write fake pull request snippets and rubric criteria.",
      "Create review prompts for correctness, clarity, and tests.",
      "Score sample review notes against a local rubric.",
      "Add feedback summaries and improvement suggestions.",
    ],
    concepts: [
      "Rubric design",
      "Static analysis basics",
      "Prompt evaluation",
      "Developer experience",
    ],
    readmeDraft: {
      overview:
        "Code Review Coach is a local practice environment for learning how to evaluate small pull requests with structured feedback.",
      features: [
        "Browse fake pull request scenarios by topic and difficulty.",
        "Compare student review notes against a local rubric.",
        "Surface learning recommendations from missed review criteria.",
      ],
      setup: ["npm install", "npm run dev", "Use only bundled fake code samples"],
    },
    resumeBullets: [
      "Developed a local code review training interface with typed rubrics, mock pull requests, and feedback summaries.",
      "Designed evaluation criteria for correctness, maintainability, and testing to support AI-adjacent developer education workflows.",
    ],
  },
];
