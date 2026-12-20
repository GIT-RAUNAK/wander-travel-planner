
# 🌍 WANDER — Explore the World. Plan Your Story.

WANDER is a modern travel discovery and trip-planning platform designed to help users explore destinations around the world and organise their travel experiences through a visually engaging and user-friendly interface.

The project aims to provide a premium travel experience through beautiful destination photography, intuitive navigation, interactive components and a clean, responsive design.

Our long-term vision is to evolve WANDER into a complete travel platform where users can discover destinations, plan journeys, manage itineraries and organise their trips in one place.

---

## 🚀 Project Overview

- **Project Name:** WANDER
- **Tagline:** Explore the World. Plan Your Story.
- **Project Type:** Travel Discovery and Trip Planning Platform
- **Frontend:** React + Vite
- **Development Status:** Frontend Development
- **Repository:** `wander-travel-planner`

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend library for building UI components |
| JavaScript | Application logic and interactivity |
| JSX | Writing React component structures |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| Vite | Development server and build tooling |
| npm | Package management |
| ESLint | Code quality and linting |
| Git | Version control |
| GitHub | Repository hosting and collaboration |
| VS Code | Development environment |

---

# 📌 Project Development Phases

## Phase 0 — Project Foundation & Initial Setup

**Status: Completed**

The initial project foundation was established using HTML, CSS and vanilla JavaScript.

The primary objective of this phase was to establish the development environment, initialise version control and create the initial project structure.

### Work Completed

- Established the local WANDER project environment.
- Created and initialised the Git repository.
- Created the remote GitHub repository.
- Established the initial project folder structure.
- Configured the `.gitignore` file.
- Created the initial README documentation.
- Established the Git workflow for project development.
- Configured remote repository connectivity.
- Created the initial commits and pushed the project to GitHub.

### Outcome

A functional project foundation and collaborative GitHub repository were established, providing the starting point for frontend development.

---

## Phase 1 — Homepage Development

**Status: Initial Homepage Foundation Developed**

The homepage was developed to establish WANDER's visual identity and create the primary landing experience.

Development was divided between the two team members using independent feature branches.

### 1.1 — Homepage Foundation

**Developer: Raunak**

#### Work Completed

- Established the homepage HTML and CSS foundation.
- Created the initial homepage layout.
- Implemented the hero background and visual scene.
- Developed the desktop hero section.
- Added the primary homepage content.
- Refined the overall homepage presentation.

### 1.2 — Homepage Header

**Developer: Mohit Kumar**

#### Work Completed

- Developed the homepage header structure.
- Integrated the WANDER logo.
- Implemented the navigation layout.
- Added navigation links.
- Refined header alignment and spacing.
- Improved logo styling and overall header appearance.

### 1.3 — GitHub Integration

#### Work Completed

- Created separate feature branches for independent development.
- Integrated homepage contributions through GitHub pull requests.
- Merged the completed homepage development branches into the main integration branch.
- Maintained development history through Git commits.

### Outcome

The initial homepage foundation, including the navigation header and desktop hero section, was established.

---

## Phase 1.5 — Migration to React + Vite

**Status: Completed**

As the project evolved, the development approach was upgraded from vanilla HTML, CSS and JavaScript to React.

The migration was performed to establish a component-based frontend architecture that supports maintainability, reusability and future application expansion.

### Work Completed

- Migrated the frontend application to React.
- Integrated React DOM.
- Configured Vite as the development and build tool.
- Established the React application entry point.
- Created the main application component.
- Organised the application into reusable components and page-level components.
- Separated component-specific CSS files.
- Preserved the existing homepage assets.
- Configured the existing ESLint setup.
- Updated the package configuration and dependencies.
- Established npm scripts for development, linting and production builds.
- Removed legacy project files from the integrated application.

### React Application Structure

The application follows a component-based architecture:

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── Header.css
│   ├── Hero.jsx
│   └── Hero.css
│
├── pages/
│   └── Home.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

### Component Responsibilities

| File | Responsibility |
|---|---|
| `main.jsx` | React application entry point |
| `App.jsx` | Main application component |
| `Home.jsx` | Homepage composition |
| `Header.jsx` | Website navigation and branding |
| `Hero.jsx` | Homepage hero section |
| `Header.css` | Header styling |
| `Hero.css` | Hero section styling |
| `index.css` | Global styling and brand configuration |

### Outcome

WANDER successfully transitioned to a React + Vite frontend architecture, establishing a maintainable foundation for developing additional pages and interactive features.

---

## 🎨 Design & Branding

WANDER follows a modern and premium travel-inspired visual identity.

The design direction focuses on:

- Cinematic destination photography.
- Elegant typography.
- Clean and intuitive navigation.
- Dark navy visual elements.
- Warm gold accents.
- Consistent spacing and visual hierarchy.
- Responsive and user-friendly layouts.

### Brand Colour Palette

| Colour | Hex Code | Purpose |
|---|---|---|
| Navy | `#07111f` | Primary brand background |
| Gold | `#d4af37` | Accent and highlights |
| White | `#ffffff` | Primary text |
| Muted Grey | `#b8c0cc` | Secondary text |

These colours are maintained through global CSS custom properties.

---

## 📁 Project Directory Structure

```text
WANDER/
│
├── public/
│   └── assets/
│       ├── fonts/
│       ├── icons/
│       │   ├── right.png
│       │   └── Wander-Logo.png
│       │
│       └── images/
│           └── wander-hero.png
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Hero.jsx
│   │   └── Hero.css
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── README.md
└── .gitignore
```

---

## ⚙️ Getting Started

Follow these steps to run WANDER locally.

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd WANDER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 5. Run ESLint

```bash
npm run lint
```

### 6. Create a Production Build

```bash
npm run build
```

### 7. Preview the Production Build

```bash
npm run preview
```

---

## 🌿 Git & Collaboration Workflow

WANDER is developed collaboratively using Git and GitHub.

The project follows a feature-branch workflow to support independent development and controlled integration.

### Branching Strategy

- `main` — Shared integration branch.
- `feature/*` — Individual feature development branches.
- Feature branches are integrated into `main` through GitHub pull requests.

### Development Workflow

1. Synchronise the local repository with the latest main branch.
2. Create a dedicated feature branch.
3. Implement the assigned functionality.
4. Test the implementation.
5. Commit the completed changes.
6. Push the feature branch to GitHub.
7. Create a pull request.
8. Review and merge changes into `main`.

This approach helps maintain development history, minimise conflicts and support collaboration between team members.

---

## 👥 Development Team

| Developer | Responsibilities |
|---|---|
| Raunak | Project planning, coordination and frontend development |
| Mohit Kumar | Collaborative frontend development and UI implementation |

Both developers contribute to the same repository through independent development branches and GitHub integration.

---

## 🎯 Long-Term Project Vision

WANDER aims to evolve into a complete travel discovery and trip-planning application.

The broader product vision includes:

- Destination discovery and exploration.
- Interactive destination search.
- Personalised travel planning.
- Trip creation and management.
- Travel itinerary organisation.
- User authentication and profiles.
- Saved destinations and trips.
- Collaborative trip planning.
- Persistent user data.

The longer-term technical direction includes the MERN stack:

- **MongoDB** — Database.
- **Express.js** — Backend framework.
- **React** — Frontend library.
- **Node.js** — Server runtime.

The current development focus is on establishing a polished and maintainable React frontend.

---

## 📖 Development Philosophy

WANDER follows an incremental and modular development approach.

Our development process focuses on:

- Clear project architecture.
- Reusable React components.
- Maintainable code.
- Consistent UI/UX.
- Responsive design.
- Version control discipline.
- Collaborative development.
- Continuous testing and refinement.

Each development module is approached through requirement analysis, design, implementation, testing and GitHub integration.

---

**WANDER — Explore the World. Plan Your Story.** 🌍
