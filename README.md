# luisferhenriquez.com

Personal portfolio. The city is on top; scroll down and each layer of the ground is a job. In English and Spanish.

Static site on GitHub Pages: plain HTML, CSS and JavaScript modules, no build step and no dependencies.

## Edit the content

All the content is in two files with the same structure:

- `data/resume.json`: English
- `data/resume.es.json`: Spanish

The site and the printable CV (`cv-print.html`) both read them. After any change, run the tests: they fail if the two files stop matching or a text is empty.

```bash
node --test tests/
```

Useful fields:

| Field | What it does |
|---|---|
| `profile.photo` | Path to a photo, such as `assets/photo.jpg`. Empty: no photo |
| `experience[].object` | Buried object of that layer: `countries`, `bus`, `vault`, `sprout`, `truck`, `monitor` or `stone` |
| `experience[].objectLabels` | Texts inside the `countries` and `bus` drawings |
| `experience[].summary` / `description` | Short text for the site / full text for the CV |
| `featured` | `id` of the project told in depth. It needs a `case`; `case.diagram` is optional |

The introduction and the contact links are also written in `index.html` and `cv-print.html`, so they show even if the data does not load. Change them in both places.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Add `?lang=es` to open it in Spanish.

## Structure

| Path | Purpose |
|---|---|
| `js/app.js` | Starts the page |
| `js/i18n.js` | Language choice and data loading |
| `js/render.js` | Data to HTML |
| `js/scene.js` | The city and the buried objects |
| `js/depth-rail.js` | The rail with the years |
| `js/cv.js`, `js/cv-markup.js` | Printable CV |
| `css/` | `base.css` plus one file per section |
| `assets/` | Icon and link preview image |

The movement is CSS only (`animation-timeline`). Browsers without it, and people who ask for less motion, get the same page standing still.

## License

MIT
