# Luis Henriquez - Portfolio

Personal portfolio website with a retro terminal aesthetic, built for GitHub Pages.

**Live Demo:** [bikerlfh.github.io](https://bikerlfh.github.io)

## Overview

A data-driven portfolio and resume website featuring a 1980s computer terminal design with Matrix rain background, CRT effects, and phosphor green text. All content is loaded dynamically from a single JSON file.

## Features

- **Retro Terminal UI** - Authentic terminal aesthetic with scanlines and CRT overlay
- **Matrix Rain Background** - Canvas-based falling character animation
- **Dynamic Content** - All sections rendered from `data/resume.json`
- **Responsive Design** - Mobile-first with hamburger menu navigation
- **ATS-Friendly CV** - Print-optimized resume page for job applications
- **Interactive Elements** - Expandable project details, real-time clock, typing effects

## Tech Stack

- HTML5 / CSS3 / JavaScript (ES6 Modules)
- Canvas API for Matrix animation
- Google Fonts (Space Grotesk, Space Mono)
- Material Symbols icons

## Project Structure

```
├── index.html              # Main portfolio page
├── cv-print.html           # ATS-friendly resume
├── 404.html                # Custom error page
├── data/
│   └── resume.json         # All resume content
├── css/
│   ├── main.css            # Entry point
│   ├── base/               # Variables, reset, typography
│   ├── components/         # Header, sidebar, terminal, footer
│   └── effects/            # Matrix, CRT effects
└── js/
    ├── main.js             # App initialization
    ├── resume-loader.js    # Data fetching & rendering
    ├── matrix.js           # Matrix rain animation
    ├── navigation.js       # Menu & scroll handling
    ├── clock.js            # Real-time clock
    └── typing.js           # Typewriter effect
```

## Sections

| Section | Description |
|---------|-------------|
| About | Professional summary with typing cursor |
| Experience | Work history timeline |
| Education | Academic background |
| Skills | Technical skills with progress bars |
| Soft Skills | Leadership, mentoring, etc. |
| Projects | Notable projects with expandable details |
| Certifications | Professional certifications |
| Languages | Language proficiency levels |

## Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/bikerlfh/bikerlfh.github.io.git
   ```

2. Serve with any static server:
   ```bash
   npx serve .
   # or
   python -m http.server 8000
   ```

3. Open `http://localhost:8000`

## Customization

Edit `data/resume.json` to update:
- Profile information
- Work experience
- Education
- Skills and proficiency levels
- Projects
- Certifications
- Social links

The website will automatically reflect changes on reload.

## Deployment

Push to the `main` branch - GitHub Pages will automatically deploy.

## License

MIT License

---

Built with retro vibes by [Luis Henriquez](https://github.com/bikerlfh)
