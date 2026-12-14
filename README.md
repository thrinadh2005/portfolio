# Portfolio — Adabala Venkata Thrinadh

Interactive, responsive personal portfolio built with vanilla HTML, CSS, and JavaScript, featuring an architectural drafting blueprint theme, dual Dark/Daylight modes, voice assistant & guided walkthrough, and verified credentials.

## Key Features

- **Architectural Theme & Dual Modes**: Matte Obsidian + Mineral Teal dark canvas and Misty Coastal Slate daylight mode over an SVG drafting & isometric blueprint backdrop.
- **Voice Assistant & Guided Tour**: Built-in Web Speech voice narration (`Play Intro`) and hands-free microphone voice commands (`Voice Assistant` button in the navbar).
- **Interactive Modules**: Viewer profile switcher (`Thrinadh`, `Recruiter`, `Developer`, `Innovator`), Command Palette (`Ctrl+K` / `Cmd+K`), 6 curated Originals with live & GitHub links, auto-rotating 5-Season journey, and 20+ verified certificate previews.
- **Responsive Design**: Verified across 360px mobile through 1920px+ widescreen displays.

## Folder Structure

```
.
├── index.html                   # Portfolio layout & modals
├── styles.css                   # Design tokens, responsive grid & motion
├── script.js                    # State, data, voice engine & interactivity
├── assets/
│   ├── icons/                   # Custom AT favicon SVG & PNGs
│   ├── images/                  # Optimized WebP portrait & project previews
│   ├── docs/                    # 1-page A4 Resume PDF
│   └── certificates/            # Verified certificate PDFs & WebP previews
├── vercel.json                  # Deployment configuration
├── .vercelignore
├── .gitignore
├── .nojekyll
└── README.md
```

## Setup

Serve the root folder statically or deploy directly to Vercel / GitHub Pages—no build step required.
