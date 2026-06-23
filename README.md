# 🚀 Pratyush Manivansh - Premium Software Engineer Portfolio

Welcome to the world-class, premium personal brand portfolio website for **Pratyush Manivansh**—Software Engineer, Full Stack Web Developer, and Java Developer. 

This website has been architected from the ground up to reflect the design language, clean aesthetics, and interactive polish used by senior engineers at top-tier product firms like Google, Stripe, Vercel, and Apple. It is built to impress tech recruiters within the first 5 seconds of loading.

---

## ✨ Outstanding Engineering & UX Features

Instead of presenting an exhaustive, flat resume, this application presents an engaging digital product sandbox:

1. **🌌 Space-SaaS Aesthetic Theme**: Frame-synchronized deep slate background paired with blue-to-purple glowing aurora backlights and fluid layout spacing.
2. **✨ Interactive HTML Canvas Particles**: A performance-optimized cosmic particle starglow tracking background with zero reliance on heavy external libraries.
3. **🪄 Mouse coordinates Glow Backlight**: A responsive cursor tracking glow that expands slightly as viewers hover above clickable nodes (links & buttons) in desktop browsers.
4. **🧠 Dynamic Hero Carousel**: Typographic name presentation paired with an auto-scrolling terminal role loops (using Framer Motion).
5. **🎛️ Interactive Project Sandbox**: 
   - **CareerPilot AI**: Playable chat interface simulating an intake with an AI career consultant.
   - **Civic Problem Solver**: Active voting feed letting users click to upvote neighborhood road and electrical reports.
   - **Bookstore REST API / NEXT-Tech**: Simulated server telemetry logs showcasing terminal startup registers.
   - **Quiz Application**: Functional multiple-choice test taking console with real-time scoring.
6. **📊 Live-style GitHub Dashboard**: 
   - An interactive, responsive **Daily Commit Contribution Graph** where hovering over a colored cell triggers a detailed tooltip trace (e.g. `June 12: 4 commits`).
   - SVG percentage charts illustrating his language distribution weights (Java, React, Shell).
   - Star/Fork counts displaying his leading active repositories.
7. **🔒 Virtual Credentials Certifications Vault**: Click-to-verify credential frames rendering clean custom mock degrees with date, issuer, and signature parameters on selection.
8. **📑 Professional timelines**: Vertical timeline linking internships (CodTech, HCTMM MedTech, Gradtwin) with bullet achievements and acquired technology indices.
9. **📬 Responsive Contact Form**: Form fields with interactive validation, loaders, and beautiful "Success/Error Message Dialogs".
10. **📱 Universal Responsive Fluidity**: Beautiful spacing density from ultra-wide display rigs to compact mobile screens, rounded by classic top-border page scroll progress trackers.

---

## 📂 Project Architecture

```markdown
├── index.html                 # Main application document entry
├── metadata.json              # Applet metadata (GCP descriptions, etc.)
├── package.json               # Main package dependencies & run commands
├── vercel.json                # Custom routing configuration for Vercel
├── tsconfig.json              # TypeScript compilation specifications
├── vite.config.ts             # Vite bundler configurations with HMR controls
├── src/
│   ├── main.tsx               # Main DOM client root booster
│   ├── App.tsx                # Master applet coordinator & layout framework
│   ├── index.css              # Custom font bindings & global Tailwind rules
│   ├── types.ts               # Core TypeScript entities contracts
│   ├── data.ts                # Central Profile Database for Pratyush Manivansh
│   └── components/
│       ├── ParticleBackground.tsx  # Dynamic HTML5 Canvas particles loop
│       ├── Navbar.tsx              # Floating glassmorphic header navigation
│       ├── Hero.tsx                # Landing banner, 3D card & metric nodes
│       ├── About.tsx               # Narrative bio & educational timelines
│       ├── Skills.tsx              # Progressive tech-meters & group filters
│       ├── Experience.tsx          # Vertically connected internship timeline
│       ├── Projects.tsx            # Filterable grid with interactive sandboxes
│       ├── GitHubDashboard.tsx     # Commit heatmap matrix & repo charts
│       ├── Certifications.tsx     # Credential catalog with verification modals
│       ├── Achievements.tsx        # High-impact milestone cards
│       └── Contact.tsx             # Validated form with status overlay dialogs
```

---

## 🛠️ Personalization Guide

To modify statistics, descriptions, active repositories, or timeline details, you only need to interact with a single file: `src/data.ts`. 

All elements inside this file are strongly typed via `src/types.ts`.

### 1. Update Core Bio Details
```typescript
// src/data.ts
export const portfolioData = {
  personalInfo: {
    name: 'Your Name',
    titles: ['Engineer Role A', 'Developer Role B'],
    phone: 'Your Phone Number',
    email: 'your.email@domain.com',
    linkedin: 'Your LinkedIn link',
    github: 'Your GitHub brand link',
    aboutStory: `Write your professional background narrative in plain-text here...`
  }
}
```

### 2. Tailor Project Mockups
To configure projects, edit the `projects` array. You can define specific `demoMock` configurations:
* Use type `'chat'` to create a messaging UI.
* Use type `'terminal'` to output server startup logs.
* Use type `'dashboard'` to render list tables with dynamic voting handles.
* Use type `'widget'` to draw multiple-choice exam structures or weather panels.

---

## 🏃 Local Development Instructions

Follow these steps to spin up the application on your local machine:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Boot up the Dev Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` inside your browser of choice.

3. **Validate TypeScript / Linting**:
   ```bash
   npm run lint
   ```

4. **Compile Production Bundle**:
   ```bash
   npm run build
   ```
   Vite will output highly optimized static files inside the `dist/` directory, ready to serve over any modern web proxy or CDN.

---

## 🌐 Deploying to Hosting Platforms

### 1. Deploy with Vercel
Thanks to the included `vercel.json` file, you can link your GitHub account and spin this up in seconds:
* Point a new Vercel project to your repository.
* Select **Vite** as your preset.
* Double-check that your Build Command is `npm run build` and your Output Directory is `dist`.

### 2. Deploy with Netlify / GitHub Pages
Deploy the bundled static folder (`dist/`) directly to Netlify or GitHub pages. Safe for iframe contexts and completely persistent!

---

### *“Building the future, one project at a time.”*
🏆 **Designed & Engineered for Pratyush Manivansh (2026)**
