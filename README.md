# Resume Project Generator for CS Students

A fake-data Next.js dashboard that helps CS students choose realistic portfolio project ideas, understand what to build, and turn those ideas into GitHub README sections and resume bullet drafts.

## Problem

CS students often know they need portfolio projects, but they get stuck choosing ideas that match their skill level, available time, preferred stack, and career goals. This project turns that vague decision into a guided workflow with sample profiles, project recommendations, learning milestones, and career-focused writing prompts.

## Core Features

- Fake student profile selector with sample goals, stacks, and timelines.
- Project browser with filters for skill level, stack, career path, and time available.
- Simple recommendation scoring based on profile fit, career path, stack overlap, and timeline.
- Selected project detail panel with summary, match score, impact, milestones, and concepts to learn.
- Two-project comparison panel for evaluating tradeoffs between project ideas.
- Generated GitHub README draft sections for the selected project.
- Beginner-friendly, technical, and concise resume bullet draft variants.
- Local copy buttons for README and resume output sections.
- MVP safety/status panel that clearly marks the app as fake/sample data only.

## Tech Stack

- Next.js App Router
- React client components
- TypeScript
- Tailwind CSS
- Local typed sample data

## Screenshots
- Dashboard overview:
<img width="1919" height="927" alt="Main Dashboard" src="https://github.com/user-attachments/assets/2cacdf59-66af-4e03-824d-39b23aa88fac" />

- Profile matching and project browser:
<img width="1301" height="961" alt="Student Profile Match" src="https://github.com/user-attachments/assets/cb60242e-6996-47dd-afd4-ae3037741f8d" />

- Selected project detail and comparison panel:
<img width="483" height="646" alt="Two-project comparison" src="https://github.com/user-attachments/assets/f7214be3-7692-49fc-bb58-a91c9888e183" />

- Learning Milestones
<img width="523" height="251" alt="Learning Milestones" src="https://github.com/user-attachments/assets/56377155-1262-4e54-b223-6df6cd540d4b" />

- README panel:
<img width="460" height="954" alt="README DRAFT" src="https://github.com/user-attachments/assets/5b69ca64-7196-4c8a-b15b-b5d3ce24296c" />

- Resume bullet output panel:
<img width="483" height="510" alt="Resume Bullet Variants" src="https://github.com/user-attachments/assets/34ec6b3f-3b6a-4058-b1cb-cf2301ea3ee1" />



## What I Learned

- How to model structured fake data with TypeScript types.
- How to build controlled filters and derive UI state from local data.
- How to create a simple scoring system that is easy to explain in a README or interview.
- How to render multiple output panels from one selected project object.
- How to keep a career-focused app privacy-safe by avoiding real resumes, accounts, emails, or job applications.

## Privacy and Safety

This MVP uses fake/sample data only.

It does not use real resumes, real job applications, real users, accounts, payments, Supabase, email automation, private documents, or deployment credentials. All sample profiles, project ideas, README drafts, and resume bullets are synthetic.

## Run Locally

```bash
npm install
npm run dev
```

Open the local development URL in your browser, usually:

```text
http://localhost:3000
```

## Future Improvements

- Add local export/download for generated README and resume sections.
- Add more fake student profiles across different career paths.
- Add printable output for a selected project plan.
- Add saved comparison presets for common student goals.
- Polish screenshots and GitHub presentation.
- Prepare for deployment later, after privacy and security review.

## Resume Bullet Draft

- Built a Next.js project recommendation dashboard for CS students using typed fake data, controlled filters, profile-based match scoring, and reusable React UI panels.
- Created generated README and resume bullet output sections from structured local project data while keeping the MVP privacy-safe with fake/sample data only.
