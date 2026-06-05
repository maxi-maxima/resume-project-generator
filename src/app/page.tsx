"use client";

import { useMemo, useState } from "react";
import {
  projectIdeas,
  studentProfiles,
  type ProjectIdea,
  type StudentProfile,
} from "@/data/projectIdeas";

type FilterState = {
  skillLevel: string;
  stack: string;
  careerPath: string;
  timeAvailable: string;
};

const allFilters = "All";

type ProjectMatch = {
  score: number;
  reasons: string[];
};

type ReadmeSection = {
  title: string;
  items: string[];
};

function uniqueValues(values: string[]) {
  return Array.from(new Set(values)).sort();
}

function weeksFromProfile(timeAvailable: StudentProfile["timeAvailable"]) {
  return Number.parseInt(timeAvailable, 10);
}

function weekRangeFromProject(timeAvailable: ProjectIdea["timeAvailable"]) {
  const values = timeAvailable.match(/\d+/g)?.map(Number) ?? [];

  if (values.length === 1) {
    return { min: values[0], max: values[0] };
  }

  return { min: values[0] ?? 0, max: values[1] ?? values[0] ?? 0 };
}

function scoreProjectMatch(
  profile: StudentProfile,
  project: ProjectIdea,
): ProjectMatch {
  const stackMatches = profile.preferredStack.filter((tool) =>
    project.stack.includes(tool),
  );
  const profileWeeks = weeksFromProfile(profile.timeAvailable);
  const projectWeeks = weekRangeFromProject(project.timeAvailable);
  const fitsTime =
    profileWeeks >= projectWeeks.min && profileWeeks <= projectWeeks.max;
  const nearTime =
    !fitsTime &&
    profileWeeks >= projectWeeks.min - 1 &&
    profileWeeks <= projectWeeks.max + 1;

  const reasons: string[] = [];
  let score = 0;

  if (project.skillLevel === profile.skillLevel) {
    score += 3;
    reasons.push("level");
  }

  if (project.careerPath === profile.careerPath) {
    score += 3;
    reasons.push("career path");
  }

  if (stackMatches.length > 0) {
    score += Math.min(stackMatches.length, 2) * 2;
    reasons.push(`stack: ${stackMatches.join(", ")}`);
  }

  if (fitsTime) {
    score += 2;
    reasons.push("time fit");
  } else if (nearTime) {
    score += 1;
    reasons.push("near time fit");
  }

  return { score, reasons };
}

function getMatchLabel(score: number) {
  if (score >= 9) {
    return "Strong match";
  }

  if (score >= 6) {
    return "Good match";
  }

  if (score >= 3) {
    return "Partial match";
  }

  return "Explore";
}

function formatReadmeDraft(project: ProjectIdea, sections: ReadmeSection[]) {
  return [
    `# ${project.title}`,
    ...sections.map((section) =>
      [
        `## ${section.title}`,
        ...section.items.map((item) =>
          section.title === "Overview" ? item : `- ${item}`,
        ),
      ].join("\n"),
    ),
  ].join("\n\n");
}

function formatResumeBullets(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function CopyButton({ label, text }: { label: string; text: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    window.setTimeout(() => setCopyState("idle"), 1800);
  }

  const statusLabel =
    copyState === "copied"
      ? "Copied"
      : copyState === "error"
        ? "Copy failed"
        : label;

  return (
    <button
      type="button"
      onClick={copyText}
      className="inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100"
    >
      {statusLabel}
    </button>
  );
}

function FilterGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      >
        {[allFilters, ...options].map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ProjectCard({
  project,
  match,
  selected,
  onSelect,
}: {
  project: ProjectIdea;
  match: ProjectMatch;
  selected: boolean;
  onSelect: () => void;
}) {
  const recommended = match.score >= 6;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-lg border p-4 text-left shadow-sm transition ${
        selected
          ? "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-100"
          : recommended
            ? "border-emerald-200 bg-emerald-50/60 hover:border-emerald-300 hover:bg-emerald-50"
            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
            {project.skillLevel}
          </span>
          <span className="rounded-full bg-cyan-100 px-2.5 py-1 text-xs font-semibold text-cyan-800">
            {project.careerPath}
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
            {project.timeAvailable}
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            recommended
              ? "bg-emerald-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {getMatchLabel(match.score)}
        </span>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-950">
        {project.title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tool) => (
          <span
            key={tool}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600"
          >
            {tool}
          </span>
        ))}
      </div>
      {match.reasons.length > 0 ? (
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">
          Matches {match.reasons.join(" + ")}
        </p>
      ) : null}
    </button>
  );
}

function ProfileSelector({
  profiles,
  selectedProfile,
  onSelect,
}: {
  profiles: StudentProfile[];
  selectedProfile: StudentProfile;
  onSelect: (profileId: string) => void;
}) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Fake student profile
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">
            Match ideas to a sample student
          </h2>
        </div>
        <label className="flex min-w-56 flex-col gap-2 text-sm font-medium text-slate-700">
          Select profile
          <select
            value={selectedProfile.id}
            onChange={(event) => onSelect(event.target.value)}
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          >
            {profiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-5">
        {profiles.map((profile) => {
          const selected = profile.id === selectedProfile.id;

          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => onSelect(profile.id)}
              className={`rounded-lg border p-4 text-left shadow-sm transition ${
                selected
                  ? "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-100"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <p className="text-sm font-semibold text-slate-950">
                {profile.name}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                {profile.skillLevel} / {profile.careerPath}
              </p>
              <p className="mt-3 text-sm leading-5 text-slate-600">
                {profile.timeAvailable} available
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function MvpSafetyPanel() {
  const safetyItems = [
    "Fake/sample data only",
    "No real resumes",
    "No real job applications",
    "No accounts",
    "No payments",
    "No Supabase yet",
    "No deployment",
    "Phase 1 MVP status",
  ];

  return (
    <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
            MVP safety/status
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-950">
            Local prototype boundaries
          </h2>
        </div>
        <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Phase 1 MVP
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {safetyItems.map((item) => (
          <span
            key={item}
            className="rounded-md border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function SectionList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ComparisonProjectSummary({
  label,
  project,
  match,
}: {
  label: string;
  project: ProjectIdea;
  match: ProjectMatch;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        {label}
      </p>
      <h3 className="mt-2 text-lg font-semibold text-slate-950">
        {project.title}
      </h3>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Skill
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {project.skillLevel}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Path
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {project.careerPath}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Time
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {project.timeAvailable}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Match
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {match.score} / 10
          </p>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Stack
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.stack.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Resume value / impact
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {project.impact}
        </p>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Milestones
          </p>
          <ul className="mt-2 space-y-2">
            {project.milestones.slice(0, 3).map((milestone) => (
              <li
                key={milestone}
                className="flex gap-2 text-sm leading-5 text-slate-700"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{milestone}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Concepts
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.concepts.map((concept) => (
              <span
                key={concept}
                className="rounded-md bg-white px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectComparisonPanel({
  selectedProject,
  comparisonProject,
  comparisonOptions,
  selectedMatch,
  comparisonMatch,
  onComparisonChange,
}: {
  selectedProject: ProjectIdea;
  comparisonProject: ProjectIdea;
  comparisonOptions: ProjectIdea[];
  selectedMatch: ProjectMatch;
  comparisonMatch: ProjectMatch;
  onComparisonChange: (projectId: string) => void;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Two-project comparison
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">
            Compare selected idea with another sample project
          </h2>
        </div>
        <label className="flex min-w-64 flex-col gap-2 text-sm font-medium text-slate-700">
          Compare with
          <select
            value={comparisonProject.id}
            onChange={(event) => onComparisonChange(event.target.value)}
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          >
            {comparisonOptions.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <ComparisonProjectSummary
          label="Selected project"
          project={selectedProject}
          match={selectedMatch}
        />
        <ComparisonProjectSummary
          label="Comparison project"
          project={comparisonProject}
          match={comparisonMatch}
        />
      </div>
    </section>
  );
}

function ReadmeDraftPanel({ project }: { project: ProjectIdea }) {
  const readmeSections: ReadmeSection[] = [
    { title: "Overview", items: project.readmeDraft.overview },
    { title: "Features", items: project.readmeDraft.features },
    { title: "Tech stack", items: project.readmeDraft.techStack },
    { title: "Learning notes", items: project.readmeDraft.learningNotes },
    {
      title: "Future improvements",
      items: project.readmeDraft.futureImprovements,
    },
    { title: "Local setup", items: project.readmeDraft.setup },
  ];
  const fullReadmeText = formatReadmeDraft(project, readmeSections);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          GitHub README draft
        </h3>
        <CopyButton label="Copy README" text={fullReadmeText} />
      </div>
      <div className="mt-4 space-y-5 rounded-lg bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100">
        <p className="text-emerald-300"># {project.title}</p>
        {readmeSections.map((section) => (
          <div key={section.title}>
            <p className="text-emerald-300">## {section.title}</p>
            <div className="mt-2 space-y-1">
              {section.items.map((item) => (
                <p key={item}>
                  {section.title === "Overview" ? item : `- ${item}`}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ResumeBulletPanel({
  bullets,
}: {
  bullets: ProjectIdea["resumeBullets"];
}) {
  const variants = [
    {
      title: "Beginner-friendly",
      description: "Plain wording for early resume drafts.",
      copyLabel: "Copy beginner",
      items: bullets.beginnerFriendly,
    },
    {
      title: "Technical",
      description: "More detail for project writeups and interviews.",
      copyLabel: "Copy technical",
      items: bullets.technical,
    },
    {
      title: "Concise",
      description: "Shorter bullets for tight resume space.",
      copyLabel: "Copy concise",
      items: bullets.concise,
    },
  ];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Resume bullet drafts
      </h3>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        {variants.map((variant) => (
          <div
            key={variant.title}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold text-slate-950">
                  {variant.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {variant.description}
                </p>
              </div>
              <CopyButton
                label={variant.copyLabel}
                text={formatResumeBullets(variant.items)}
              />
            </div>
            <ul className="mt-3 space-y-3">
              {variant.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [selectedProfileId, setSelectedProfileId] = useState(
    studentProfiles[0].id,
  );
  const [filters, setFilters] = useState<FilterState>({
    skillLevel: allFilters,
    stack: allFilters,
    careerPath: allFilters,
    timeAvailable: allFilters,
  });
  const [selectedId, setSelectedId] = useState(projectIdeas[0].id);
  const [comparisonId, setComparisonId] = useState(
    projectIdeas[1]?.id ?? projectIdeas[0].id,
  );

  const filterOptions = useMemo(
    () => ({
      skillLevel: uniqueValues(projectIdeas.map((project) => project.skillLevel)),
      stack: uniqueValues(projectIdeas.flatMap((project) => project.stack)),
      careerPath: uniqueValues(projectIdeas.map((project) => project.careerPath)),
      timeAvailable: uniqueValues(
        projectIdeas.map((project) => project.timeAvailable),
      ),
    }),
    [],
  );

  const selectedProfile =
    studentProfiles.find((profile) => profile.id === selectedProfileId) ??
    studentProfiles[0];

  const projectMatches = useMemo(
    () =>
      new Map(
        projectIdeas.map((project) => [
          project.id,
          scoreProjectMatch(selectedProfile, project),
        ]),
      ),
    [selectedProfile],
  );

  const filteredProjects = projectIdeas
    .filter((project) => {
      const matchesSkill =
        filters.skillLevel === allFilters ||
        project.skillLevel === filters.skillLevel;
      const matchesStack =
        filters.stack === allFilters || project.stack.includes(filters.stack);
      const matchesPath =
        filters.careerPath === allFilters ||
        project.careerPath === filters.careerPath;
      const matchesTime =
        filters.timeAvailable === allFilters ||
        project.timeAvailable === filters.timeAvailable;

      return matchesSkill && matchesStack && matchesPath && matchesTime;
    })
    .sort((left, right) => {
      const leftScore = projectMatches.get(left.id)?.score ?? 0;
      const rightScore = projectMatches.get(right.id)?.score ?? 0;

      if (leftScore !== rightScore) {
        return rightScore - leftScore;
      }

      return left.title.localeCompare(right.title);
    });

  const selectedProject =
    filteredProjects.find((project) => project.id === selectedId) ??
    filteredProjects[0] ??
    projectIdeas[0];
  const selectedProjectMatch = projectMatches.get(selectedProject.id) ?? {
    score: 0,
    reasons: [],
  };
  const comparisonOptions = projectIdeas.filter(
    (project) => project.id !== selectedProject.id,
  );
  const comparisonProject =
    comparisonOptions.find((project) => project.id === comparisonId) ??
    comparisonOptions[0] ??
    selectedProject;
  const comparisonProjectMatch = projectMatches.get(comparisonProject.id) ?? {
    score: 0,
    reasons: [],
  };

  function updateFilter(key: keyof FilterState, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
        <header className="grid gap-6 border-b border-slate-200 pb-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Resume Project Generator MVP
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Portfolio project ideas for CS students
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Choose a fake student profile, highlight matching project ideas,
              then turn the selected idea into learning milestones, a README
              outline, and resume-ready bullet drafts.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <p className="text-2xl font-semibold text-slate-950">
                {studentProfiles.length}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                profiles
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-950">
                {projectIdeas.length}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                ideas
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-950">
                {filterOptions.careerPath.length}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                paths
              </p>
            </div>
          </div>
        </header>

        <MvpSafetyPanel />

        <ProfileSelector
          profiles={studentProfiles}
          selectedProfile={selectedProfile}
          onSelect={setSelectedProfileId}
        />

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Active matching profile
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                {selectedProfile.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {selectedProfile.focus}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Level
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {selectedProfile.skillLevel}
                </p>
              </div>
              <div className="rounded-lg bg-slate-100 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Path
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {selectedProfile.careerPath}
                </p>
              </div>
              <div className="rounded-lg bg-slate-100 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Time
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {selectedProfile.timeAvailable}
                </p>
              </div>
              <div className="rounded-lg bg-slate-100 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {selectedProfile.preferredStack.join(", ")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4">
          <FilterGroup
            label="Skill level"
            value={filters.skillLevel}
            options={filterOptions.skillLevel}
            onChange={(value) => updateFilter("skillLevel", value)}
          />
          <FilterGroup
            label="Stack"
            value={filters.stack}
            options={filterOptions.stack}
            onChange={(value) => updateFilter("stack", value)}
          />
          <FilterGroup
            label="Career path"
            value={filters.careerPath}
            options={filterOptions.careerPath}
            onChange={(value) => updateFilter("careerPath", value)}
          />
          <FilterGroup
            label="Time available"
            value={filters.timeAvailable}
            options={filterOptions.timeAvailable}
            onChange={(value) => updateFilter("timeAvailable", value)}
          />
        </section>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-950">
                Project idea browser
              </h2>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200">
                {filteredProjects.length} shown
              </span>
            </div>
            <div className="space-y-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  match={projectMatches.get(project.id) ?? { score: 0, reasons: [] }}
                  selected={project.id === selectedProject.id}
                  onSelect={() => setSelectedId(project.id)}
                />
              ))}
              {filteredProjects.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm leading-6 text-slate-600">
                  No sample projects match these filters. Try widening one
                  filter to see more synthetic ideas.
                </div>
              ) : null}
            </div>
          </section>

          <aside className="space-y-5">
            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                    Selected project detail
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                    {selectedProject.title}
                  </h2>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                  {getMatchLabel(selectedProjectMatch.score)}
                </span>
              </div>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {selectedProject.summary}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-100 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Time
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-950">
                    {selectedProject.timeAvailable}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-100 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Level
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-950">
                    {selectedProject.skillLevel}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-100 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Match score
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-950">
                    {selectedProjectMatch.score} / 10
                  </p>
                </div>
              </div>
              <div className="mt-5 rounded-lg bg-slate-950 p-4 text-sm leading-6 text-white">
                <span className="font-semibold text-emerald-300">
                  Why it works:
                </span>{" "}
                {selectedProject.impact}
                {selectedProjectMatch.reasons.length > 0 ? (
                  <p className="mt-3 text-slate-300">
                    Profile match: {selectedProjectMatch.reasons.join(", ")}.
                  </p>
                ) : null}
              </div>
            </section>

            <ProjectComparisonPanel
              selectedProject={selectedProject}
              comparisonProject={comparisonProject}
              comparisonOptions={comparisonOptions}
              selectedMatch={selectedProjectMatch}
              comparisonMatch={comparisonProjectMatch}
              onComparisonChange={setComparisonId}
            />

            <div className="grid gap-5 xl:grid-cols-2">
              <SectionList
                title="Learning milestones"
                items={selectedProject.milestones}
              />
              <SectionList
                title="Concepts to learn"
                items={selectedProject.concepts}
              />
            </div>

            <ReadmeDraftPanel project={selectedProject} />

            <ResumeBulletPanel bullets={selectedProject.resumeBullets} />
          </aside>
        </div>
      </div>
    </main>
  );
}
