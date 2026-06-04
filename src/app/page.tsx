"use client";

import { useMemo, useState } from "react";
import { projectIdeas, type ProjectIdea } from "@/data/projectIdeas";

type FilterState = {
  skillLevel: string;
  stack: string;
  careerPath: string;
  timeAvailable: string;
};

const allFilters = "All";

function uniqueValues(values: string[]) {
  return Array.from(new Set(values)).sort();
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
  selected,
  onSelect,
}: {
  project: ProjectIdea;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-lg border p-4 text-left shadow-sm transition ${
        selected
          ? "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-100"
          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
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
    </button>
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

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    skillLevel: allFilters,
    stack: allFilters,
    careerPath: allFilters,
    timeAvailable: allFilters,
  });
  const [selectedId, setSelectedId] = useState(projectIdeas[0].id);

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

  const filteredProjects = projectIdeas.filter((project) => {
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
  });

  const selectedProject =
    filteredProjects.find((project) => project.id === selectedId) ??
    filteredProjects[0] ??
    projectIdeas[0];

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
              Browse synthetic project tracks, narrow them by goals and
              constraints, then turn the selected idea into learning milestones,
              a README outline, and resume-ready bullet drafts.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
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
                {filterOptions.stack.length}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                stacks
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
                  {selectedProject.timeAvailable}
                </span>
              </div>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {selectedProject.summary}
              </p>
              <div className="mt-5 rounded-lg bg-slate-950 p-4 text-sm leading-6 text-white">
                <span className="font-semibold text-emerald-300">
                  Why it works:
                </span>{" "}
                {selectedProject.impact}
              </div>
            </section>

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

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                GitHub README draft
              </h3>
              <div className="mt-4 rounded-lg bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100">
                <p className="text-emerald-300"># {selectedProject.title}</p>
                <p className="mt-3">{selectedProject.readmeDraft.overview}</p>
                <p className="mt-4 text-emerald-300">## Features</p>
                {selectedProject.readmeDraft.features.map((feature) => (
                  <p key={feature}>- {feature}</p>
                ))}
                <p className="mt-4 text-emerald-300">## Local setup</p>
                {selectedProject.readmeDraft.setup.map((step) => (
                  <p key={step}>- {step}</p>
                ))}
              </div>
            </section>

            <SectionList
              title="Resume bullet draft"
              items={selectedProject.resumeBullets}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
