# Pomodoro Timer

A simple Pomodoro timer built with plain HTML, CSS, and JavaScript. No build step required.

**Live demo:** https://david-daisuke.github.io/pomodoro-timer/

## Features

- Switch between 25-minute work and 5-minute break sessions
- Start, pause, and reset
- Remaining time shown in the browser tab title
- Sound alert and browser notification when a session ends
- Responsive design that works well on mobile
- Optional auto-switch to the next session when one ends

## Running locally

Just open `index.html` in your browser.

To serve it with a local web server instead (requires Python):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deployment

Pushing to the `main` branch automatically deploys the site to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).
