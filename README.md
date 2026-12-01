# Dilnaz Tubekbayeva · Personal portfolio

A single-page portfolio for Software Engineering TSIS #01 at KBTU. The eight sections cover the introduction, biography, education, skills, academic projects, activities, future plans, and professional profiles and privacy. The Modern Editorial design uses the assignment’s Dusty Rose palette.

The site uses semantic HTML, CSS, vanilla JavaScript, and LocalStorage. It includes English, Russian, Kazakh, and Italian, with English as the default. The language switch updates the visible copy, accessible labels, page title and description, and document language while keeping the current section in view. With JavaScript disabled, the English page and all section links remain available.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:8000/) in a browser. No dependency installation or build is required. Use HTTP when testing language persistence because LocalStorage behavior for directly opened files can vary by browser.

## Repository

- `index.html` contains semantic markup and English fallback copy.
- `css/style.css` defines the palette, responsive layouts, focus states and motion.
- `js/main.js` controls language switching, persistence, and compact navigation.
- `js/translations.js` contains four dictionaries with identical keys.
- `assets/images/` contains the owner-supplied portrait and three project screenshots.
- `docs/` contains the original assignment and design references.
- `TESTING.md` maps acceptance criteria to checks and records results.
- `AGENTS.md` and `THIRD_PARTY_LICENSES.md` document contributor conventions and asset provenance.

## InfinityFree handoff

For manual deployment, create a free InfinityFree site and upload only `index.html`, `css/`, `js/`, and approved files in `assets/` to its web root. Enable HTTPS for the chosen subdomain and verify the public URL, layout, links, all languages, storage, and Lighthouse mobile score before recording release details. Keep assignment sources and test evidence outside the public web root. This prototype has no server-side requirements. Host-specific HTTPS and runtime behavior still need verification.

## Prototype limitations

Typography uses locally installed fonts and system fallbacks. Only the supplied academic projects and professional profiles are included. English B2 is listed as proficiency, and the EPAM course is marked in progress. Coursework summaries describe each subject in general terms and should be reviewed against the actual courses. See the test matrix for verification still due before submission.
