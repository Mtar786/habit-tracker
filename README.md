# Habit Tracker

A **habit tracker** helps you keep track of repeated behaviors and visualize your progress over time.  The concept is simple: cross off each day you complete your habit on a calendar and watch your streak grow【830354506996385†L65-L70】.  Seeing a streak encourages consistency because it serves as a visual cue to act, provides immediate feedback and motivation, and feels satisfying to record your success【830354506996385†L89-L93】.

This project provides a complete habit‑tracking application built with **React** and **Recharts**.  It lets you create habits, record daily completions, view your current streak, visualize your progress as a chart, and set up simple reminders.  The frontend is entirely local‑storage based—there is no backend server—so everything runs in your browser.

## Features

- **Create habits:** add a habit name and optional reminder time(s).
- **Track completions:** check off the habit each day to build a streak and store the result locally.
- **Streak calculation:** the app computes your current consecutive‑day streak by looking at your completion history.
- **Charts:** Recharts provides a composable charting library for React built on top of SVG and D3; it lets you quickly build customizable charts from reusable components【161615157058372†L29-L50】.  We use it to render a 30‑day history chart for each habit.
- **Reminders:** you can set one or more reminder times per habit.  The app uses the browser’s Notification API to remind you when it’s time to perform the habit.  Notifications require that you grant permission when prompted.
- **Persistent data:** all habits and their history are stored in the browser’s `localStorage` so they persist between sessions without requiring a backend.

## Getting Started

1. **Install dependencies**

   Navigate to the project directory and install the dependencies using npm:

   ```bash
   cd habit-tracker
   npm install
   ```

2. **Run the development server**

   ```bash
   npm start
   ```

   This starts the application on <http://localhost:3000>.  The page reloads as you edit source files.

3. **Build for production**

   To create a production build:

   ```bash
   npm run build
   ```

   The optimized static files are output to the `build/` folder.

## Project Structure

```
habit-tracker/
├── README.md          – documentation and setup instructions
├── package.json       – project metadata and dependencies
├── .gitignore         – files and folders to ignore in version control
├── public/
│   └── index.html     – HTML entry point loaded by React
└── src/
    ├── index.js       – application bootstrap
    ├── App.js         – main component managing state and routing
    ├── styles.css     – global styles
    └── components/
        ├── HabitList.js   – lists habits and renders habit cards
        ├── HabitForm.js   – form to add new habits
        ├── HabitCard.js   – displays a single habit with streak and chart
        └── StreakChart.js – renders the 30‑day completion chart
```

## Implementation Notes

- **Storing habits:** Each habit record contains an `id`, `name`, an array of `records` (one entry per completion with a date string), and an array of `reminders` (time strings like `"08:30"`).  This state is persisted to `localStorage` using `JSON.stringify` and loaded on app start.
- **Streak calculation:** To compute the current streak, we sort the completion dates descending and count how many consecutive days (working backwards from today) appear in the history.  If we hit a day without a completion, the streak stops.
- **Charts:** The `StreakChart` component constructs an array of the last 30 days with values `0` or `1` based on whether the habit was completed on each day.  Recharts then renders a small line chart with the date on the x‑axis and completion (0/1) on the y‑axis.
- **Reminders:** The app uses `window.Notification` to request permission and, if granted, schedules checks every minute.  When the current time matches one of a habit’s reminder times, a notification is shown.  You must keep the browser open for notifications to appear; there is no background service.

## License

This project is released under the MIT License.