# CHRONOVA

**Make every minute count.**

CHRONOVA is a personal time-management app built to help users track
their time, build focus habits, and reflect on their productivity. It
brings a stopwatch, Pomodoro sessions, focus goals, analytics, insights,
and a personal time capsule together in one experience.

## Features

- **Stopwatch:** Start, pause, resume, and reset the timer, with lap
  recording.
- **Pomodoro:** Work through focused 25-minute sessions followed by
  5-minute breaks.
- **Analytics:** Review focus time, completed sessions, averages, and
  recent activity.
- **Focus Goals:** Set daily and weekly focus-time targets.
- **Focus Insights:** Explore activity patterns, productive days, and
  peak focus hours.
- **Time Capsule:** Explore special moments and add or remove custom
  events.
- **Local persistence:** Save supported timer, session, goal, and
  custom-event data in the browser's local storage.
- **Responsive interface:** Designed to work across desktop, tablet,
  and mobile screen sizes.

## Tech Stack

- React
- TypeScript
- Vite
- Styled Components
- React Router
- Bootstrap
- Formik and Yup
- React Toastify

## Getting Started

### Requirements

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Move into the project directory:

```bash
cd chronova
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed in your terminal by Vite.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
```

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.

## Data Storage

CHRONOVA uses browser `localStorage` to persist supported user data.
Data is stored in the current browser and device; it is not
automatically synchronized between different browsers or devices.

## Project Structure

The source code is organized by application responsibilities, with
reusable UI components, pages, hooks, helpers, types, and shared styles.

```text
src/
├── assets/
│   └── styles/
├── components/
├── helpers/
├── hooks/
├── pages/
├── routes/
├── types/
└── ...
```

The exact structure may evolve as the project grows.

## Production Build

Before publishing, create and verify the production build:

```bash
npm run build
npm run preview
```

---

**CHRONOVA --- Make every minute count.**
