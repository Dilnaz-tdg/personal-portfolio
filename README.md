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

## Deployment

The portfolio was deployed on **December 2, 2026** using InfinityFree File Manager to upload and extract a ZIP archive into `htdocs`. [Public website](https://dilnaz-tubekbayeva.free.nf/) · [GitHub repository](https://github.com/Dilnaz-tdg/personal-portfolio)

The owner verified HTTPS, all four languages, section navigation, image loading, responsive layouts, language preference persistence, professional links, and the privacy statement on the deployed site. The owner also reported independent manual testing by Sofiya Safarova on a laptop.

| Owner-reported Lighthouse audit | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| First | 94 | 100 | 92 | 92 |
| Second | 91 | 100 | 92 | 92 |

The owner confirmed that both audits used Lighthouse **Navigation** mode and the **Mobile** device setting. Both performance scores exceeded the required 80, so **NFR-05, AC-12, and T12 passed**. Both audits displayed a hosting URL redirection warning. See [TESTING.md](TESTING.md#deployed-site-verification--2026-12-02) for the deployment evidence and the separate local Codex test history.

### Redeploying on InfinityFree

Create a free InfinityFree site. Use FTP or File Manager to put the following files in the site's assigned `htdocs` directory. Keep the relative paths and letter case exactly as shown.

```text
htdocs/
  index.html
  css/style.css
  js/main.js
  js/translations.js
  assets/images/IMG_1459.jpg
  assets/images/university-system.png
  assets/images/online-book-platform.webp
  assets/images/food-delivery.webp
```

Keep `docs/`, `.git/`, repository Markdown files, test evidence, and original image exports outside the public directory. The site needs no build step, database, or server-side application.

1. Before uploading, confirm the publication permissions in `THIRD_PARTY_LICENSES.md` and check that the local site loads all four images. Place `index.html` directly in `htdocs`, with `css/`, `js/`, and `assets/` beside it.
2. After uploading, open the direct HTTPS subdomain without a `www` prefix in a fresh browser session. Let InfinityFree's initial browser check complete. Confirm that HTTPS works and inspect whether HTTP redirects to HTTPS.
3. In browser DevTools, reload the page and check that the stylesheet, both scripts, and all four images load. Scroll through Projects to trigger lazy image loading. Check navigation, all four languages, language persistence, and the professional links on mobile and desktop.
4. Run Lighthouse in mobile mode from the browser after the hosting check completes. Record the conditions and score, along with the public URL, launch date, and release commit or tag.

[InfinityFree upload rules](https://forum.infinityfree.com/t/why-are-my-files-deleted-after-uploading-them/49310/) · [Free-subdomain HTTPS](https://forum.infinityfree.com/t/why-ssl-doesnt-work-on-www-subdomains-and-other-free-subdomain-ssl-issues/116209) · [Browser security check](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

## Prototype limitations

Typography uses locally installed fonts and system fallbacks. Only the supplied academic projects and professional profiles are included. Before submission, the owner should confirm the five coursework summaries against the actual modules, the basis for English B2 proficiency, and whether the EPAM course is still in progress. The portfolio makes no certification claim for those entries. The asset inventory and test record detail the remaining review.
