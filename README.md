# TechX Note App

A lightweight, browser-based note-taking app built with plain **HTML, CSS, and JavaScript** — no frameworks, no dependencies. Jot down quick notes with a title and body, watch your note count update live, and delete notes you no longer need.

## Features

- **Create notes** — add an optional title and a note body
- **Keyboard support** — press <kbd>Enter</kbd> inside the note field to save instantly
- **Smart titles** — notes without a title are labeled *"Untitled note"*
- **Delete notes** — remove any note with one click of the bin icon
- **Live counter** — the number of saved notes updates automatically as you add and delete
- **Input validation** — empty notes are rejected with a brief warning message
- **Colorful cards** — notes cycle through mint, sand, and coral pastel shades
- **Responsive design** — layout adapts smoothly to smaller screens

## Screenshots

![App screenshot 1](img/Screenshot%202026-08-23%20at%204.03.04%20PM.png)

![App screenshot 2](img/Screenshot%202026-08-23%20at%204.07.31%20PM.png)

![App screenshot 3](img/Screenshot%202026-08-23%20at%204.07.33%20PM.png)

![App screenshot 4](img/Screenshot%202026-08-23%20at%204.07.42%20PM.png)

![App screenshot 5](img/Screenshot%202026-08-23%20at%204.08.35%20PM.png)

## Getting Started

No build step or installation required.

1. Clone or download this repository:
   ```bash
   git clone <repository-url>
   ```
2. Open `index.html` in your web browser.

That's it — start writing notes.

## Usage

| Action | How |
|---|---|
| Add a note | Type a title (optional) and note text, then click the **+** button |
| Quick add | Press <kbd>Enter</kbd> while typing in the note field |
| Delete a note | Click the bin icon in the top-right corner of a note card |

> An empty note body cannot be saved — a warning appears for a few seconds instead.

## Project Structure

```
noteApp/
├── index.html    # App markup
├── style.css     # All styling (responsive, no frameworks)
├── script.js     # Note creation, deletion, and counter logic
└── img/          # SVG icons (add, bin)
```

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — grid/flexbox layouts, custom properties, glassmorphism effects, media queries
- **Vanilla JavaScript** — DOM manipulation and event handling

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## License

This project is open source and available for personal and educational use.
