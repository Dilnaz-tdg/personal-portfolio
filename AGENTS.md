# Portfolio contributor guide

Use `docs/requirements.md` as the source of truth for content, the eight-section scope, FR-01–FR-16, NFR-01–NFR-10, and AC-01–AC-18. Preserve the original files in `docs/`. Keep the Modern Editorial layout and Dusty Rose palette.

- Serve locally with `python3 -m http.server 8000 --bind 127.0.0.1`.
- Use semantic HTML, CSS, vanilla JavaScript, relative paths and UTF-8. Keep runtime files suitable for static hosting with no build step.
- Keep English fallback copy in HTML and all four dictionaries aligned. Use meaningful names and textContent for translation updates. Retain stable section IDs.
- Keep the single language preference in LocalStorage and handle storage failure. Use only approved public content and links. Keep credentials, student ID, grades, private documents and photographs out of public files. The project scope excludes tracking, forms, authentication and backend services.
- Run `node --check js/main.js` and `node --check js/translations.js`. Verify responsive widths from 320 to 1920 px, keyboard focus, all locales, persistence, blocked storage and links. Record actual results, defects, fixes and reruns in `TESTING.md`. For release, add a second browser, independent user session, deployed HTTPS verification and mobile Lighthouse evidence.
- Review AI changes for functionality, privacy, security, accessibility and maintainability. Preserve real prompts and responses with tool and model details where visible. Record human evaluations and evidence for accepted, corrected and rejected suggestions. Obtain owner review for localized personal copy and media.
