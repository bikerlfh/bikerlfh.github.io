# Terminal Portfolio

Personal portfolio website with a retro terminal aesthetic, built for GitHub Pages.

**Live Demo:** [bikerlfh.github.io](https://bikerlfh.github.io)

## Features

- **Retro CRT aesthetic** with scanlines and phosphor glow effects
- **Matrix rain animation** background
- **Dynamic content loading** from JSON file for easy updates
- **Responsive design** that works on all devices
- **Modular CSS architecture** using CSS custom properties
- **ES6 JavaScript modules** for clean, maintainable code
- **No build step required** - works directly with GitHub Pages

## Project Structure

```
src/
├── index.html              # Main HTML file (structure only)
├── cv-print.html           # Printable CV page
├── 404.html                # Custom 404 page
├── .nojekyll               # Prevents Jekyll processing
├── data/
│   └── resume.json         # CV/Resume data (edit this file!)
├── css/
│   ├── main.css            # CSS entry point (imports all modules)
│   ├── cv-print.css        # Printable CV styles
│   ├── layout.css          # Layout utilities
│   ├── base/
│   │   ├── variables.css   # CSS custom properties
│   │   ├── reset.css       # CSS reset
│   │   └── typography.css  # Typography utilities
│   ├── components/
│   │   ├── header.css      # Header styles
│   │   ├── sidebar.css     # Sidebar navigation
│   │   ├── terminal.css    # Main content area
│   │   └── footer.css      # Footer styles
│   └── effects/
│       ├── crt.css         # CRT effects (scanlines, etc.)
│       └── matrix.css      # Matrix background styles
└── js/
    ├── main.js             # Application entry point
    ├── resume-loader.js    # Loads and renders resume.json
    ├── cv-print.js         # CV print page functionality
    ├── matrix.js           # Matrix rain animation
    ├── clock.js            # Real-time clock
    ├── typing.js           # Typing effect
    └── navigation.js       # Navigation controller
```

---

## Resume Data File (`src/data/resume.json`)

### What is this file?

The `resume.json` file is the **central data source** for all the content displayed on the portfolio website. It separates the content (your personal information, experience, skills, etc.) from the presentation (HTML/CSS), following the principle of separation of concerns.

**Benefits of this approach:**
- **Easy updates**: Change your information without touching HTML code
- **No coding required**: Just edit the JSON file with any text editor
- **Version control friendly**: Track changes to your resume content separately
- **Reusable data**: The same JSON can be used for other purposes (API, PDF generation, etc.)
- **Error prevention**: The structure is validated, reducing the chance of breaking the layout

### How it works

1. When the page loads, `main.js` initializes the `ResumeLoader` module
2. The loader fetches `data/resume.json` via HTTP request
3. Each section of the JSON is parsed and rendered into the corresponding HTML section
4. The page displays your personalized content dynamically

---

## JSON Schema Specification

### Complete Structure Overview

```json
{
  "profile": { },
  "about": { },
  "experience": [ ],
  "projects": [ ],
  "skills": [ ],
  "softSkills": [ ],
  "education": [ ],
  "certifications": [ ],
  "languages": [ ],
  "meta": { }
}
```

---

### `profile` (Object) - Required

Basic profile information displayed in the header and sidebar.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Display name shown in sidebar (e.g., "LUIS HENRIQUEZ") |
| `title` | string | Yes | Professional title (e.g., "Senior Backend Developer") |
| `header_title` | string | No | Custom title shown in the header (e.g., "SENIOR_DEV://LUIS.HENRIQUEZ") |
| `headline` | string | No | Brief professional headline shown below name |
| `currentPosition` | string | No | Current job position and company (e.g., "Backend Developer V @ MO") |
| `location` | string | No | Geographic location (e.g., "Bogota, Colombia") |
| `avatar` | string | Yes | URL to avatar image (supports any image URL) |
| `systemVersion` | string | Yes | Version number shown in header (e.g., "1.0.5") |
| `contact` | object | No | Contact information (phone, email) |
| `socialLinks` | object | No | Social media links (linkedin, github, email) |

**Example:**
```json
{
  "profile": {
    "name": "LUIS HENRIQUEZ",
    "title": "Senior Backend Developer",
    "header_title": "SENIOR_DEV://LUIS.HENRIQUEZ",
    "headline": "Senior Computer Engineer | Python & Django | Tech Lead",
    "currentPosition": "Backend Developer V @ MO",
    "location": "Bogota, Colombia",
    "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=developer&backgroundColor=0a0f14",
    "systemVersion": "1.0.5",
    "contact": {
      "phone": "+1234567890",
      "email": "email@example.com"
    },
    "socialLinks": {
      "linkedin": "https://www.linkedin.com/in/username/",
      "github": "https://github.com/username",
      "email": "email@example.com"
    }
  }
}
```

---

### `about` (Object) - Required

Personal description shown in the "About Me" section.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `description` | string | Yes | Main description paragraph (supports HTML like `<br>`) |
| `secondaryDescription` | string | Yes | Secondary paragraph displayed after line break |

**Example:**
```json
{
  "about": {
    "description": "[SYSTEM LOG] Senior Software Developer with 12+ years of experience in architecting high-performance scalable systems.",
    "secondaryDescription": "Currently focused on bridging legacy infrastructure with cloud-native paradigms."
  }
}
```

---

### `experience` (Array) - Required

Array of work experience entries displayed in timeline format.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `date` | string | Yes | Time period (e.g., "2020-PRESENT", "2016-2020") |
| `role` | string | Yes | Job title in uppercase (e.g., "SENIOR SOFTWARE ENGINEER") |
| `company` | string | Yes | Company or organization name |
| `description` | string | Yes | Brief description of responsibilities and achievements |
| `current` | boolean | Yes | `true` = bright timeline dot, `false` = dimmed dot |

**Example:**
```json
{
  "experience": [
    {
      "date": "2020-PRESENT",
      "role": "SENIOR SOFTWARE ENGINEER",
      "company": "TechCorp Industries",
      "description": "Lead architect for cloud-native microservices platform. Reduced system latency by 40%.",
      "current": true
    },
    {
      "date": "2016-2020",
      "role": "SOFTWARE ENGINEER II",
      "company": "DataSystems Inc.",
      "description": "Developed high-throughput data processing pipelines handling 10M+ events/day.",
      "current": false
    }
  ]
}
```

---

### `projects` (Array) - Required

Array of projects displayed in a terminal-style table. Each project has an "EXECUTE" button that expands to show the full description and links to the website or repository.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Project name with underscores (e.g., "Quantum_Engine_v2") |
| `permissions` | string | Yes | Unix-style permissions (e.g., "drwxr-xr-x", "-rw-r--r--") |
| `size` | string | Yes | Project size with unit (e.g., "42.5 MB", "856 KB") |
| `description` | string | Yes | Full project description (shown when EXECUTE is clicked) |
| `websiteUrl` | string | No | URL to project website or demo (empty string if none) |
| `repoUrl` | string | No | URL to GitLab/GitHub repository (empty string if none) |
| `skills` | array | No | Array of technology/skill tags related to the project (e.g., ["Python", "Django", "AWS"]) |

**Note:** If both `websiteUrl` and `repoUrl` are empty, the project will display "[PRIVATE/INTERNAL PROJECT]" instead of links.

**Example:**
```json
{
  "projects": [
    {
      "name": "My_Public_Project",
      "permissions": "drwxr-xr-x",
      "size": "42.5 MB",
      "description": "A detailed description of the project that appears when clicking EXECUTE.",
      "websiteUrl": "https://myproject.com",
      "repoUrl": "https://gitlab.com/username/my-project"
    },
    {
      "name": "Internal_Tool",
      "permissions": "-rw-r--r--",
      "size": "12.8 MB",
      "description": "An internal tool used at work. Source code is private.",
      "websiteUrl": "",
      "repoUrl": ""
    }
  ]
}
```

---

### `skills` (Array) - Required

Array of technical skills with proficiency levels shown as progress bars.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `category` | string | Yes | Skill category tag displayed in brackets |
| `name` | string | Yes | Skill or technology name |
| `level` | number | Yes | Proficiency level from 0 to 100 (rendered as bar) |

**Suggested categories:** `LANG`, `INFRA`, `DB`, `TOOL`, `FRAMEWORK`, `CLOUD`, `DEVOPS`, `FRONT`, `INTEG`

**Example:**
```json
{
  "skills": [
    { "category": "LANG", "name": "Python", "level": 85 },
    { "category": "LANG", "name": "JavaScript/TS", "level": 90 },
    { "category": "INFRA", "name": "Docker/K8s", "level": 90 },
    { "category": "DB", "name": "PostgreSQL", "level": 80 }
  ]
}
```

**Visual representation:**
- `level: 85` renders as `████████░░ 85%`
- `level: 90` renders as `█████████░ 90%`

---

### `softSkills` (Array) - Required

Array of soft skills displayed with status indicators.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Hexadecimal identifier (e.g., "0x01", "0x02") |
| `name` | string | Yes | Skill name in uppercase with underscores |
| `status` | string | Yes | Status indicator text |

**Suggested statuses:** `ENABLED`, `ACTIVE`, `RUNNING`, `SYNCED`, `OPTIMIZED`, `READY`, `LOADED`

**Example:**
```json
{
  "softSkills": [
    { "id": "0x01", "name": "TEAM_LEADERSHIP", "status": "ENABLED" },
    { "id": "0x02", "name": "MENTORSHIP_v3", "status": "ACTIVE" },
    { "id": "0x03", "name": "AGILE_SCRUM_MGR", "status": "RUNNING" },
    { "id": "0x04", "name": "PROBLEM_SOLVER", "status": "OPTIMIZED" }
  ]
}
```

---

### `education` (Array) - Required

Array of educational background entries in timeline format.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `date` | string | Yes | Date in format "YYYY-MM-DD" or custom format |
| `degree` | string | Yes | Degree name in uppercase (e.g., "MSC COMPUTER SCIENCE") |
| `institution` | string | Yes | University or institution name |
| `description` | string | Yes | Focus area, honors, or additional details |
| `current` | boolean | Yes | `true` = bright dot (most recent), `false` = dimmed dot |

**Example:**
```json
{
  "education": [
    {
      "date": "2012-09-01",
      "degree": "MSC COMPUTER SCIENCE",
      "institution": "University of Technology, Cyber-Core Division",
      "description": "Focus: High Performance Computing & Distributed Storage Systems",
      "current": true
    },
    {
      "date": "2010-06-15",
      "degree": "BSC SOFTWARE ENGINEERING",
      "institution": "Global Systems Institute",
      "description": "Graduated with Honors. Specialization in Compiler Design.",
      "current": false
    }
  ]
}
```

---

### `certifications` (Array) - Required

Array of professional certifications displayed in table format.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `licenseId` | string | Yes | Certification ID or license number |
| `issuer` | string | Yes | Issuing organization name |
| `status` | string | Yes | Verification status (displayed as badge) |
| `date` | string | Yes | Date when certification was obtained (e.g., "2024-06", "NATIVE") |

**Example:**
```json
{
  "certifications": [
    {
      "licenseId": "AWS-SAA-2023-9021",
      "issuer": "Amazon Web Services",
      "status": "Verified",
      "date": "2023-09"
    },
    {
      "licenseId": "K8S-CKAD-2412",
      "issuer": "Cloud Native Computing Foundation",
      "status": "Verified",
      "date": "2024-01"
    }
  ]
}
```

---

### `languages` (Array) - Required

Array of languages with proficiency levels displayed in table format.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Language name (e.g., "English", "Spanish") |
| `level` | string | Yes | Proficiency level (e.g., "Native", "B2 - Professional", "C1") |

**Example:**
```json
{
  "languages": [
    {
      "name": "English",
      "level": "B2 - Professional"
    },
    {
      "name": "Spanish",
      "level": "Native"
    }
  ]
}
```

---

### `meta` (Object) - Required

Metadata for SEO (Open Graph) and footer customization.

#### `meta.openGraph` (Object)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Title for social media sharing |
| `description` | string | Yes | Description for social media previews |

#### `meta.footer` (Object)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `ip` | string | Yes | Fake IP address displayed in footer |
| `encoding` | string | Yes | Character encoding displayed (e.g., "UTF-8") |
| `mode` | string | Yes | User mode displayed (e.g., "SUPERUSER", "ADMIN") |

**Example:**
```json
{
  "meta": {
    "openGraph": {
      "title": "Developer Portfolio | Terminal Edition",
      "description": "Senior Software Developer with 12+ years of experience"
    },
    "footer": {
      "ip": "192.168.1.104",
      "encoding": "UTF-8",
      "mode": "SUPERUSER"
    }
  }
}
```

---

## Quick Start: Editing Your Resume

1. Open `src/data/resume.json` in any text editor
2. Modify the values for each field (keep the structure intact)
3. Save the file
4. Refresh the browser to see your changes

**Tips:**
- Keep strings in double quotes: `"value"`
- Arrays use square brackets: `[ ]`
- Objects use curly braces: `{ }`
- Separate items with commas (no trailing comma on last item)
- Use a JSON validator if you encounter errors

---

## Deployment to GitHub Pages


### Deploy from root

1. Move all contents from `src/` to the repository root
2. Go to Settings > Pages
3. Select `main` branch and `/ (root)` folder
4. Click Save

## Local Development

You need a local server due to CORS restrictions when loading the JSON file.

```bash
# Using Python
cd src && python -m http.server 8000

# Using Node.js
npx serve src

# Using PHP
cd src && php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Customization

### Colors

Edit `css/base/variables.css` to change the color scheme:

```css
:root {
  --color-phosphor: #33ff33;      /* Main terminal green */
  --color-phosphor-dim: #1a801a;  /* Dimmed green */
  --color-primary: #1773cf;       /* Accent blue */
  --color-bg-dark: #0a0f14;       /* Background */
}
```

### Avatar

Use any image URL for your avatar. The default uses [DiceBear](https://www.dicebear.com/):
```
https://api.dicebear.com/7.x/bottts/svg?seed=YOUR_NAME
```

### Adding New Sections

To add a new section:
1. Add the data structure to `resume.json`
2. Add the HTML skeleton to `index.html`
3. Create a render method in `js/resume-loader.js`

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+

## License

MIT License - Feel free to use and modify for your own portfolio.
