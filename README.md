# OpSec Playground

A modern, web-based code playground with live preview — write HTML, CSS, and JavaScript and see your changes instantly.

> Inspired by CodePen, JSFiddle, and StackBlitz.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite)
![Monaco](https://img.shields.io/badge/Editor-Monaco-5b5bf5)

---

## Features

- **3 Editor Tabs** — HTML, CSS, and JavaScript with syntax highlighting
- **Live Preview** — Instant iframe preview with 450ms debounce
- **Dark / Light Mode** — Smooth theme transitions
- **Monaco Editor** — The same editor that powers VS Code, with IntelliSense & custom snippets
- **Resizable Layout** — Split pane with draggable divider
- **In-App Console** — Captures `console.log`, `warn`, `error`, and `info` from the preview
- **Auto-Save** — Persists your code to localStorage
- **Live Stats Bar** — Lines, characters, render time, errors
- **Confetti & Sounds** — Celebratory feedback on successful renders

---

## Quick Start

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

```bash
npm run build    # Production build
npm run preview  # Preview production build
```

---

## Keyboard Shortcuts

| Shortcut               | Action              |
| ---------------------- | ------------------- |
| `Ctrl/Cmd + S`         | Trigger save badge  |
| `Tab` _(in editor)_    | Accept snippet      |
| `Esc` _(in editor)_    | Close suggestion    |

---

## Tech Stack

| Layer       | Stack                          |
| ----------- | ------------------------------ |
| Framework   | React 18 + TypeScript          |
| Bundler     | Vite 5                         |
| Editor      | Monaco Editor                  |
| Styling     | CSS Modules + Custom Properties |
| Fonts       | Inter (UI), JetBrains Mono (Code) |
| Effects     | Web Audio API, Canvas API      |

---

## Project Structure

```
src/
├── components/
│   ├── Header/       # Logo, tabs, theme & sound toggles
│   ├── Editor/       # Monaco editor + IntelliSense snippets
│   ├── Preview/      # Browser frame, live preview & console
│   ├── Layout/       # Resizable split pane
│   ├── Stats/        # Live stats bar
│   └── Effects/      # Confetti, page loader
├── store/            # Editor context with useReducer
├── hooks/            # usePreview, useDebounced, useConsoleCapture, useRenderTime, useSound
├── constants/        # Default showcase templates
├── types/            # TypeScript type definitions
└── styles/           # Global design system & animations
```

---

## Design

- **Light theme**: `#fafafa` background, `#5b5bf5` accent
- **Dark theme**: `#0a0a0a` background, `#818cf8` accent
- Spring easing (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for interactive elements
- Respects `prefers-reduced-motion`

---

## License

MIT
