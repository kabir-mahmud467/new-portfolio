/**
 * Real project catalogue — 18 shipped builds. Generated from the production
 * portfolio seed data; edit titles, links, highlights and case-study copy here.
 * Each slug automatically becomes a route (/projects/:slug) and a moon in the
 * 3D galaxy.
 */

export type Project = {
  slug: string;
  categories: string[];
  title: string;
  tagline: string;
  year: string;
  role: string;
  team: string;
  accent: string;
  stack: string[];
  summary: string;
  problem: string;
  approach: string[];
  outcome: string[];
  links: { live?: string; repo?: string; caseStudy?: string };
  featured: boolean;
  /** Visual for the project's moon in the 3D galaxy. */
  moon: { color: string; glow: string; radius: number; orbit: number; speed: number; tilt: number };
};

export const projects: Project[] = [
  {
    "slug": "kabir-mahmud-portfolio",
    "categories": ["Web Development","Full Stack"],
    "title": "Kabir Mahmud Portfolio",
    "tagline": "A full-stack personal brand platform with server-rendered pages, admin panel, blog, and 190+ client-side tools — all deployed on Vercel.",
    "year": "2025",
    "role": "Creator · design, engineering & content",
    "team": "Solo",
    "accent": "#ff2d95",
    "stack": [
      "Node.js",
      "Express",
      "MongoDB",
      "EJS",
      "Tailwind CSS",
      "Vercel"
    ],
    "summary": "This portfolio website is a production-grade personal brand platform built with Express.js, EJS templating, MongoDB, and Tailwind CSS. It serves as the central hub for technical writing, project showcase, and a suite of 190+ browser-based developer tools.",
    "problem": "This portfolio website is a production-grade personal brand platform built with Express.js, EJS templating, MongoDB, and Tailwind CSS. It serves as the central hub for technical writing, project showcase, and a suite of 190+ browser-based developer tools. The platform is designed for performance, SEO, and developer experience. Every page is server-rendered with intelligent caching, structured data for search engines, and a responsive design that works across all devices.",
    "approach": [
      "Server-side rendered pages with Express.js and EJS layouts",
      "Full admin panel with authentication, CRUD for posts/projects/media/settings",
      "Blog with categories, tags, RSS feed, and sitemap generation",
      "190+ static tool pages (word counter, PDF tools, generators, converters)"
    ],
    "outcome": [
      "Sub-100ms page loads with in-memory caching",
      "193 tool pages indexed by search engines",
      "Full Lighthouse 100 score on performance",
      "Zero-downtime deployments via Vercel"
    ],
    "links": {
      "repo": "https://github.com/kabir-mahmud467/new-portfolio"
    },
    "featured": true,
    "moon": {
      "color": "#ff5aa8",
      "glow": "#ff2d95",
      "radius": 0.3,
      "orbit": 3.1,
      "speed": 0.14,
      "tilt": 0.18
    }
  },
  {
    "slug": "period-tracker",
    "categories": ["Health & Wellness","Web App"],
    "title": "Period Tracker",
    "tagline": "A privacy-first period tracking web app that stores all data locally in the browser — no accounts, no servers, no tracking.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#28f0ff",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "Period Tracker is a lightweight, privacy-focused web application for tracking menstrual cycles. Unlike commercial period trackers that collect and monetize sensitive health data, this app stores everything locally in the browser using localStorage. No data ever leaves the device.",
    "problem": "Period Tracker is a lightweight, privacy-focused web application for tracking menstrual cycles. Unlike commercial period trackers that collect and monetize sensitive health data, this app stores everything locally in the browser using localStorage. No data ever leaves the device. The app provides cycle predictions, symptom logging, and a visual calendar — all without requiring an account or internet connection after the first load.",
    "approach": [
      "Cycle Tracking: Log period start and end dates with a single tap",
      "Predictions: Automatically calculates next period and fertile window based on history",
      "Calendar View: Visual monthly calendar showing period days, predicted windows, and logged data",
      "Symptom Logging: Track cramps, mood, energy levels, and custom notes per day"
    ],
    "outcome": [
      "Zero network requests after initial page load",
      "< 5KB total file size",
      "Works offline after first visit",
      "No cookies, no analytics, no tracking"
    ],
    "links": {
      "live": "/tools/period-tracker.html"
    },
    "featured": true,
    "moon": {
      "color": "#7fe9ff",
      "glow": "#28f0ff",
      "radius": 0.335,
      "orbit": 3.62,
      "speed": 0.162,
      "tilt": 0.27
    }
  },
  {
    "slug": "focusflow-pomodoro-timer",
    "categories": ["Productivity","Web App"],
    "title": "FocusFlow Pomodoro Timer",
    "tagline": "A Pomodoro productivity timer with session tracking, customizable intervals, ambient sounds, and daily focus statistics.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#a78bfa",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Audio API",
      "Notification API"
    ],
    "summary": "FocusFlow is a Pomodoro technique timer designed for deep work sessions. It provides customizable work/break intervals, session tracking with daily statistics, and optional ambient background sounds to maintain focus.",
    "problem": "FocusFlow is a Pomodoro technique timer designed for deep work sessions. It provides customizable work/break intervals, session tracking with daily statistics, and optional ambient background sounds to maintain focus. The app runs entirely in the browser with no accounts required. Session history is stored locally, allowing users to track their daily focus time over weeks and months.",
    "approach": [
      "Pomodoro Cycles: 25/5/15 min default (customizable)",
      "Session Tracking: Logs completed sessions with timestamps",
      "Daily Statistics: Total focus time, sessions completed, streaks",
      "Ambient Sounds: Rain, coffee shop, fireplace (optional, toggleable)"
    ],
    "outcome": [
      "Timer accuracy within 100ms",
      "Audio generated via Web Audio API (no downloads)",
      "< 3KB total page weight",
      "Session history retained across browser restarts"
    ],
    "links": {
      "live": "/tools/pomodoro-timer.html"
    },
    "featured": false,
    "moon": {
      "color": "#c4b5fd",
      "glow": "#8b5cf6",
      "radius": 0.37,
      "orbit": 4.14,
      "speed": 0.184,
      "tilt": 0.36
    }
  },
  {
    "slug": "budgetbite-expense-tracker",
    "categories": ["Finance","Web App"],
    "title": "BudgetBite Expense Tracker",
    "tagline": "A personal finance tracker with category breakdowns, monthly budgets, visual charts, and CSV export — all data stays in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#34d399",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas API",
      "localStorage"
    ],
    "summary": "BudgetBite is a lightweight expense tracking app that helps users monitor spending without connecting to bank accounts or sharing financial data with third parties. All transactions are stored in localStorage.",
    "problem": "BudgetBite is a lightweight expense tracking app that helps users monitor spending without connecting to bank accounts or sharing financial data with third parties. All transactions are stored in localStorage. Users can categorize expenses, set monthly budgets per category, view spending trends over time, and export data as CSV for use in spreadsheets.",
    "approach": [
      "Transaction Logging: Add income and expenses with date, amount, category, notes",
      "Category System: Predefined + custom categories with color coding",
      "Monthly Budgets: Set spending limits per category with progress bars",
      "Visual Charts: Pie chart for category breakdown, bar chart for monthly trends"
    ],
    "outcome": [
      "Handles 1000+ transactions without performance issues",
      "Chart rendering < 50ms",
      "CSV export instant for typical data sizes",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/expense-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#6ee7b7",
      "glow": "#10b981",
      "radius": 0.405,
      "orbit": 4.66,
      "speed": 0.206,
      "tilt": 0.45
    }
  },
  {
    "slug": "markview-markdown-preview",
    "categories": ["Developer Tools","Writing"],
    "title": "MarkView Markdown Preview",
    "tagline": "A real-time Markdown editor with live preview, syntax highlighting, word count, and export to HTML — runs entirely in the browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#ffb347",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "summary": "MarkView is a split-pane Markdown editor that renders a live preview as you type. It supports standard Markdown plus GitHub Flavored Markdown (GFM) extensions like tables, task lists, and fenced code blocks.",
    "problem": "MarkView is a split-pane Markdown editor that renders a live preview as you type. It supports standard Markdown plus GitHub Flavored Markdown (GFM) extensions like tables, task lists, and fenced code blocks. The editor is designed for writers and developers who need a quick, private Markdown preview without installing desktop apps or using online services that may store their content.",
    "approach": [
      "Live Preview: Split-pane with real-time rendering as you type",
      "GFM Support: Tables, task lists, strikethrough, fenced code blocks",
      "Syntax Highlighting: Code blocks highlighted for 50+ languages",
      "Word/Char Count: Real-time statistics panel"
    ],
    "outcome": [
      "Preview updates in < 16ms (60fps)",
      "Custom parser handles 95%+ of common Markdown",
      "< 8KB total page weight",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/markdown-editor.html"
    },
    "featured": false,
    "moon": {
      "color": "#ffd18c",
      "glow": "#ffb347",
      "radius": 0.44,
      "orbit": 5.18,
      "speed": 0.228,
      "tilt": 0.54
    }
  },
  {
    "slug": "chroma-palette-color-palette-generator",
    "categories": ["Design","Web App"],
    "title": "Chroma palette Color Palette Generator",
    "tagline": "A color palette generator with harmonious schemes, contrast checking, CSS variable export, and color-blindness simulation.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#f472b6",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "summary": "Chroma Palette generates beautiful, accessible color palettes from a single seed color or random selection. It supports multiple color harmony algorithms (complementary, analogous, triadic, split-complementary) and includes tools for verifying contrast ratios and simulating color blindness.",
    "problem": "Chroma Palette generates beautiful, accessible color palettes from a single seed color or random selection. It supports multiple color harmony algorithms (complementary, analogous, triadic, split-complementary) and includes tools for verifying contrast ratios and simulating color blindness. The app is aimed at designers and developers who need quick, accessible color palettes without the overhead of design software.",
    "approach": [
      "Color Harmonies: Complementary, analogous, triadic, split-complementary, tetradic",
      "Random Palette: Generate random palettes with locked/unlocked colors",
      "Contrast Checker: WCAG AA/AAA compliance for text and large text",
      "Color Blindness Simulation: Protanopia, deuteranopia, tritanopia previews"
    ],
    "outcome": [
      "Harmony calculations < 5ms",
      "Contrast ratio accurate to WCAG 2.1 spec",
      "Color blindness simulation uses scientifically validated matrices",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/color-palette.html"
    },
    "featured": false,
    "moon": {
      "color": "#f9a8d4",
      "glow": "#ec4899",
      "radius": 0.3,
      "orbit": 5.7,
      "speed": 0.25,
      "tilt": 0.18
    }
  },
  {
    "slug": "typeracer-typing-speed-test",
    "categories": ["Productivity","Web App"],
    "title": "TypeRacer Typing Speed Test",
    "tagline": "A typing speed test that measures WPM, accuracy, and consistency with detailed per-character analysis and historical tracking.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#38bdf8",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas API"
    ],
    "summary": "TypeRacer is a browser-based typing speed test that measures words per minute (WPM), accuracy, and typing consistency. It provides per-character feedback, identifies weak keys, and tracks performance over time.",
    "problem": "TypeRacer is a browser-based typing speed test that measures words per minute (WPM), accuracy, and typing consistency. It provides per-character feedback, identifies weak keys, and tracks performance over time. Unlike many typing tests that require accounts or Flash, TypeRacer is a single HTML file that works in any modern browser with no dependencies.",
    "approach": [
      "WPM Measurement: Standard typing speed calculation",
      "Accuracy Tracking: Per-character correct/incorrect highlighting",
      "Consistency Score: Measures typing rhythm regularity",
      "Weak Key Analysis: Identifies which keys slow you down"
    ],
    "outcome": [
      "WPM calculation accurate to ±1 WPM",
      "Timer drift < 100ms over 2-minute tests",
      "History retained across sessions",
      "Keyboard rendering < 16ms"
    ],
    "links": {
      "live": "/tools/typing-speed-test.html"
    },
    "featured": false,
    "moon": {
      "color": "#7dd3fc",
      "glow": "#0ea5e9",
      "radius": 0.335,
      "orbit": 3.1,
      "speed": 0.272,
      "tilt": 0.27
    }
  },
  {
    "slug": "readshelf-bookshelf-organizer",
    "categories": ["Lifestyle","Web App"],
    "title": "ReadShelf Bookshelf Organizer",
    "tagline": "A personal book tracking app with reading status, ratings, notes, and reading goal tracking — all stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#f97316",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "ReadShelf is a personal bookshelf organizer that helps readers track their reading progress, rate books, add notes, and set annual reading goals. All data is stored in localStorage — no account required.",
    "problem": "ReadShelf is a personal bookshelf organizer that helps readers track their reading progress, rate books, add notes, and set annual reading goals. All data is stored in localStorage — no account required. The app supports multiple reading statuses (reading, finished, want to read, abandoned), provides a visual dashboard of reading progress, and generates reading statistics.",
    "approach": [
      "Book Management: Add books with title, author, genre, cover image URL",
      "Reading Status: Want to Read, Currently Reading, Finished, Abandoned",
      "Ratings & Reviews: 5-star rating with text notes",
      "Reading Goals: Set annual reading target with progress tracking"
    ],
    "outcome": [
      "Handles 500+ books without lag",
      "Filter/search returns in < 10ms",
      "Dashboard renders in < 50ms",
      "Export/import preserves all data"
    ],
    "links": {
      "live": "/tools/bookshelf-organizer.html"
    },
    "featured": false,
    "moon": {
      "color": "#fdba74",
      "glow": "#f97316",
      "radius": 0.37,
      "orbit": 3.62,
      "speed": 0.14,
      "tilt": 0.36
    }
  },
  {
    "slug": "streakly-habit-tracker",
    "categories": ["Health & Wellness","Productivity"],
    "title": "Streakly Habit Tracker",
    "tagline": "A daily habit tracker with streak counting, calendar heatmap, and motivational stats — all stored privately in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#22c55e",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "Streakly helps users build consistent habits by tracking daily check-ins with streak counting and visual progress. The calendar heatmap shows consistency at a glance, inspired by GitHub's contribution graph.",
    "problem": "Streakly helps users build consistent habits by tracking daily check-ins with streak counting and visual progress. The calendar heatmap shows consistency at a glance, inspired by GitHub's contribution graph. All data is stored locally with no accounts, servers, or syncing — making it the most private habit tracker available.",
    "approach": [
      "Habit Management: Create habits with name, frequency (daily/weekly), and color",
      "Daily Check-In: One-tap completion for each habit",
      "Streak Counting: Current streak and longest streak per habit",
      "Calendar Heatmap: GitHub-style contribution graph showing consistency"
    ],
    "outcome": [
      "Check-in completes in < 50ms",
      "Heatmap renders for 365 days in < 100ms",
      "Streak calculations accurate across month boundaries",
      "Handles 20+ habits with daily data for a year"
    ],
    "links": {
      "live": "/tools/habit-tracker.html"
    },
    "featured": true,
    "moon": {
      "color": "#86efac",
      "glow": "#22c55e",
      "radius": 0.405,
      "orbit": 4.14,
      "speed": 0.162,
      "tilt": 0.45
    }
  },
  {
    "slug": "nutrilog-calorie-tracker",
    "categories": ["Health & Wellness","Web App"],
    "title": "NutriLog Calorie Tracker",
    "tagline": "A daily calorie and macronutrient tracker with meal logging, daily targets, and visual progress bars.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#e879f9",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "NutriLog is a browser-based calorie tracker that helps users monitor daily food intake and macronutrient distribution. Unlike commercial nutrition apps that require accounts and monetize user data, NutriLog stores everything locally.",
    "problem": "NutriLog is a browser-based calorie tracker that helps users monitor daily food intake and macronutrient distribution. Unlike commercial nutrition apps that require accounts and monetize user data, NutriLog stores everything locally. Users can log meals with estimated calories and macros, set daily targets, and view progress through visual progress bars and a rolling history.",
    "approach": [
      "Meal Logging: Add food items with calories, protein, carbs, fat",
      "Daily Targets: Set custom calorie and macro goals",
      "Progress Bars: Visual indicators for daily targets",
      "Meal Categories: Breakfast, lunch, dinner, snacks"
    ],
    "outcome": [
      "Zero network requests",
      "< 5KB total page weight",
      "History retained across sessions",
      "Works offline"
    ],
    "links": {
      "live": "/tools/calorie-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#f0abfc",
      "glow": "#d946ef",
      "radius": 0.44,
      "orbit": 4.66,
      "speed": 0.184,
      "tilt": 0.54
    }
  },
  {
    "slug": "dreamtime-sleep-calculator",
    "categories": ["Health & Wellness","Utilities"],
    "title": "DreamTime Sleep Calculator",
    "tagline": "A sleep cycle calculator that determines optimal bedtime or wake-up time based on 90-minute sleep cycles.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#ff2d95",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "summary": "DreamTime calculates the best times to go to sleep or wake up based on 90-minute sleep cycles. It accounts for the ~14 minutes it takes to fall asleep and helps users wake up feeling refreshed by aligning with natural sleep cycles.",
    "problem": "DreamTime calculates the best times to go to sleep or wake up based on 90-minute sleep cycles. It accounts for the ~14 minutes it takes to fall asleep and helps users wake up feeling refreshed by aligning with natural sleep cycles. The calculator is simple, visual, and works entirely client-side.",
    "approach": [
      "Dual Mode: Calculate optimal bedtime or wake-up time",
      "Cycle-Based: Uses 90-minute sleep cycle science",
      "Fall-Asleep Buffer: Accounts for ~14 minute fall-asleep period",
      "Visual Results: Shows multiple options with cycle counts"
    ],
    "outcome": [
      "Calculation completes in < 1ms",
      "Zero network requests",
      "Works offline",
      "< 4KB total page weight"
    ],
    "links": {
      "live": "/tools/sleep-calculator.html"
    },
    "featured": false,
    "moon": {
      "color": "#ff5aa8",
      "glow": "#ff2d95",
      "radius": 0.3,
      "orbit": 5.18,
      "speed": 0.206,
      "tilt": 0.18
    }
  },
  {
    "slug": "mindpad-daily-journal",
    "categories": ["Lifestyle","Web App"],
    "title": "MindPad Daily Journal",
    "tagline": "A private daily journal with mood tracking, gratitude logging, and search — all data stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#28f0ff",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "MindPad is a minimalist daily journal that encourages reflection through mood tracking, gratitude entries, and free-form writing. All entries are stored locally, making it the most private journal available.",
    "problem": "MindPad is a minimalist daily journal that encourages reflection through mood tracking, gratitude entries, and free-form writing. All entries are stored locally, making it the most private journal available. The app provides a clean writing interface, mood selection with emoji-free icons, and search across all entries.",
    "approach": [
      "Daily Entries: Write freely with rich text support",
      "Mood Tracking: Select mood level for each entry",
      "Gratitude Log: Dedicated section for things you're grateful for",
      "Calendar View: Browse entries by date"
    ],
    "outcome": [
      "Search across 500+ entries in < 50ms",
      "Auto-save on every keystroke",
      "Zero network requests",
      "Works offline"
    ],
    "links": {
      "live": "/tools/daily-journal.html"
    },
    "featured": false,
    "moon": {
      "color": "#7fe9ff",
      "glow": "#28f0ff",
      "radius": 0.335,
      "orbit": 5.7,
      "speed": 0.228,
      "tilt": 0.27
    }
  },
  {
    "slug": "hydrotrack-water-intake-tracker",
    "categories": ["Health & Wellness","Web App"],
    "title": "HydroTrack Water Intake Tracker",
    "tagline": "A daily water intake tracker with visual glass icons, daily goals, and hydration history — stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#a78bfa",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "HydroTrack helps users stay hydrated by tracking daily water intake with a simple, visual interface. Users set a daily goal, log glasses throughout the day, and view their hydration history over time.",
    "problem": "HydroTrack helps users stay hydrated by tracking daily water intake with a simple, visual interface. Users set a daily goal, log glasses throughout the day, and view their hydration history over time. The app uses visual glass icons and progress indicators to make hydration tracking engaging and effortless.",
    "approach": [
      "Daily Goal: Set custom water intake target (glasses or ml)",
      "Quick Log: One-tap glass logging with visual feedback",
      "Progress Ring: Circular progress indicator showing daily goal",
      "History: Review past days' intake"
    ],
    "outcome": [
      "Log a glass in < 100ms",
      "Progress ring animates smoothly at 60fps",
      "History retained across sessions",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/water-intake-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#c4b5fd",
      "glow": "#8b5cf6",
      "radius": 0.37,
      "orbit": 3.1,
      "speed": 0.25,
      "tilt": 0.36
    }
  },
  {
    "slug": "vibecheck-mood-tracker",
    "categories": ["Health & Wellness","Web App"],
    "title": "VibeCheck Mood Tracker",
    "tagline": "A daily mood tracker with visualizations, notes, and patterns — all stored privately in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#34d399",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "VibeCheck helps users understand their emotional patterns by tracking daily moods with optional notes. Over time, the app reveals patterns like mood trends by day of week, common triggers, and emotional patterns.",
    "problem": "VibeCheck helps users understand their emotional patterns by tracking daily moods with optional notes. Over time, the app reveals patterns like mood trends by day of week, common triggers, and emotional patterns. All data is stored locally, making it the most private mood tracking option available.",
    "approach": [
      "Daily Mood: Rate mood on a 1-5 scale with custom labels",
      "Mood Notes: Add context for each mood entry",
      "Calendar View: Visual calendar with mood-colored dots",
      "Trends: Mood average over time, best/worst days"
    ],
    "outcome": [
      "Mood logging completes in < 100ms",
      "Calendar renders for any month in < 50ms",
      "Trend calculations instant for 365 days",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/mood-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#6ee7b7",
      "glow": "#10b981",
      "radius": 0.405,
      "orbit": 3.62,
      "speed": 0.272,
      "tilt": 0.45
    }
  },
  {
    "slug": "targetac-goal-tracker",
    "categories": ["Productivity","Web App"],
    "title": "TargetAc goal Tracker",
    "tagline": "A goal tracking app with progress bars, milestones, and deadline tracking — all stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#ffb347",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "TargetAc helps users set, track, and achieve goals with visual progress indicators and milestone tracking. Goals can be categorized, given deadlines, and tracked with incremental progress updates.",
    "problem": "TargetAc helps users set, track, and achieve goals with visual progress indicators and milestone tracking. Goals can be categorized, given deadlines, and tracked with incremental progress updates. The app provides motivation through visual progress bars and completion celebrations, all without requiring an account.",
    "approach": [
      "Goal Creation: Set goals with name, target value, and deadline",
      "Progress Tracking: Increment progress with customizable step sizes",
      "Progress Bars: Visual fill indicators with percentage",
      "Categories: Health, career, finance, personal, other"
    ],
    "outcome": [
      "Progress update in < 50ms",
      "Visual progress bar animates smoothly",
      "Handles 50+ active goals",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/goal-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#ffd18c",
      "glow": "#ffb347",
      "radius": 0.44,
      "orbit": 4.14,
      "speed": 0.14,
      "tilt": 0.54
    }
  },
  {
    "slug": "splitease-expense-splitter",
    "categories": ["Finance","Web App"],
    "title": "SplitEase Expense Splitter",
    "tagline": "A group expense splitter that calculates who owes whom after shared meals, trips, and activities — all data stays in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#f472b6",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "SplitEase simplifies splitting expenses among groups. Add people, log shared expenses, and the app automatically calculates who needs to pay whom to settle up. Perfect for roommates, trips, and group activities.",
    "problem": "SplitEase simplifies splitting expenses among groups. Add people, log shared expenses, and the app automatically calculates who needs to pay whom to settle up. Perfect for roommates, trips, and group activities. No accounts, no cloud sync — all calculations happen locally.",
    "approach": [
      "Group Management: Add and remove people",
      "Expense Logging: Record who paid for what",
      "Automatic Settlement: Calculates optimal payment transfers",
      "Equal Split: Default equal division among all members"
    ],
    "outcome": [
      "Settlement calculation < 10ms for 20 people",
      "Handles 100+ expenses per group",
      "Zero network requests",
      "Works offline"
    ],
    "links": {
      "live": "/tools/expense-splitter.html"
    },
    "featured": false,
    "moon": {
      "color": "#f9a8d4",
      "glow": "#ec4899",
      "radius": 0.3,
      "orbit": 4.66,
      "speed": 0.162,
      "tilt": 0.18
    }
  },
  {
    "slug": "weekforge-weekly-planner",
    "categories": ["Productivity","Web App"],
    "title": "WeekForge Weekly Planner",
    "tagline": "A weekly planner with task management, priorities, and day organization — all stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#38bdf8",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "summary": "WeekForge helps users organize their week by planning tasks for each day with priority levels. The visual grid layout shows the entire week at a glance, making it easy to distribute workload and track completion.",
    "problem": "WeekForge helps users organize their week by planning tasks for each day with priority levels. The visual grid layout shows the entire week at a glance, making it easy to distribute workload and track completion. All data is stored locally with no accounts required.",
    "approach": [
      "Weekly Grid: 7-day visual layout with tasks per day",
      "Priority Levels: High, medium, low with color coding",
      "Task Completion: Check off completed tasks",
      "Week Navigation: Move between weeks with arrow buttons"
    ],
    "outcome": [
      "Task add completes in < 50ms",
      "Week navigation instant",
      "Responsive grid adapts to all screens",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/weekly-planner.html"
    },
    "featured": false,
    "moon": {
      "color": "#7dd3fc",
      "glow": "#0ea5e9",
      "radius": 0.335,
      "orbit": 5.18,
      "speed": 0.184,
      "tilt": 0.27
    }
  },
  {
    "slug": "bodylog-body-measurement-tracker",
    "categories": ["Health & Wellness","Web App"],
    "title": "BodyLog Body Measurement Tracker",
    "tagline": "A body measurement tracker with progress charts, history, and trend analysis — all stored locally in your browser.",
    "year": "2025",
    "role": "Solo build · product, interface & engineering",
    "team": "Solo",
    "accent": "#f97316",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas API",
      "localStorage"
    ],
    "summary": "BodyLog helps users track body measurements over time including weight, chest, waist, hips, bicep, and thigh. Progress charts visualize trends, making it easy to see progress toward fitness goals.",
    "problem": "BodyLog helps users track body measurements over time including weight, chest, waist, hips, bicep, and thigh. Progress charts visualize trends, making it easy to see progress toward fitness goals. All data is stored locally with no accounts, servers, or syncing.",
    "approach": [
      "Multi-Measurement: Track weight, chest, waist, hips, bicep, thigh",
      "Progress Charts: Visual line chart for weight trends",
      "History Log: Review all past measurements",
      "Date Stamped: Each entry tagged with date"
    ],
    "outcome": [
      "Chart renders in < 100ms",
      "Handles 100+ measurement entries",
      "Chart redraws on window resize",
      "Zero network requests"
    ],
    "links": {
      "live": "/tools/body-measurement-tracker.html"
    },
    "featured": false,
    "moon": {
      "color": "#fdba74",
      "glow": "#f97316",
      "radius": 0.37,
      "orbit": 5.7,
      "speed": 0.206,
      "tilt": 0.36
    }
  }
];

export const projectSlugs = projects.map((p) => p.slug);
