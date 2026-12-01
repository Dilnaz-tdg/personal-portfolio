
# Personal Portfolio Website — Project Requirements

## 1. Project Overview

Project: Vibe-Coded Personal Website
Assignment: Software Engineering — TSIS #01
Author: Dilnaz Tubekbayeva
University: Kazakh-British Technical University (KBTU)
School: School of Information Technology and Engineering (SITE)
Major: Information Systems

The objective is to develop an original, multilingual, responsive,
accessible, and professional personal portfolio website using
an AI-assisted software engineering workflow.

## 2. Target Audience

- University instructors
- Potential employers
- Internship recruiters
- Fellow students
- International visitors
- General website visitors

## 3. Project Scope

### In Scope

- Personal introduction and biography
- University and previous school information
- Selected academic subjects
- Academic and personal IT projects
- Technical skills
- Achievements and professional development
- Hobbies and extracurricular activities
- Future career plans
- Four-language support
- Responsive desktop and mobile layouts
- Accessible navigation
- Professional contact links
- Privacy statement
- Website testing and deployment

### Out of Scope

- User registration and authentication
- Personal user accounts
- Database management system
- Online payments
- Administrative dashboard
- Private document storage
- Real-time messaging
- Native mobile application
- Paid hosting and domains
- Advertising and tracking systems
- Complex server-side functionality

## 4. Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage
- OpenAI Codex
- ChatGPT
- Figma
- PlantUML
- Mermaid
- Git and GitHub
- Chrome DevTools
- Lighthouse
- InfinityFree hosting

The website must use a static client-side architecture
without a custom backend or database.

## 5. Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | Personal Introduction | The website shall display a short personal introduction on the home page. |
| FR-02 | Navigation | The website shall allow visitors to navigate between all main sections. |
| FR-03 | Education | The website shall present information about KBTU, SITE, Information Systems, and previous high school education. |
| FR-04 | Academic Subjects | The website shall display selected completed academic subjects with accurate descriptions. |
| FR-05 | Projects | The website shall present academic and personal IT projects with relevant descriptions. |
| FR-06 | Technical Skills | The website shall display technical skills, programming languages, and development tools. |
| FR-07 | Achievements | The website shall present verified achievements and certifications. |
| FR-08 | Hobbies and Activities | The website shall display personal interests, hobbies, and extracurricular activities. |
| FR-09 | Future Plans | The website shall present future academic and professional goals. |
| FR-10 | Multilingual Support | The website shall provide complete Kazakh, Russian, English, and Italian language versions. |
| FR-11 | Language Switching | Visitors shall be able to switch languages from every main section without losing their current location. |
| FR-12 | Language Persistence | The website shall remember the selected language between page reloads and visits when local storage is available. |
| FR-13 | Mobile Navigation | The website shall provide an accessible and functional navigation menu on mobile devices. |
| FR-14 | Professional Contact | The website shall provide professional contact information or relevant external links. |
| FR-15 | Privacy Statement | The website shall display a clear and accessible privacy statement. |
| FR-16 | Localized Metadata | The website shall update the page title, metadata, and HTML language attribute according to the selected language. |

## 6. Non-functional Requirements

| ID | Quality Attribute | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | The website shall support screen widths from 320 px to 1920 px without unintended horizontal scrolling. |
| NFR-02 | Usability | All main sections shall be accessible through clear and consistent navigation. |
| NFR-03 | Accessibility | Interactive elements shall support keyboard navigation, visible focus indicators, and accessible labels. |
| NFR-04 | Visual Accessibility | Normal text shall maintain a minimum contrast ratio of 4.5:1, and large text shall maintain a minimum ratio of 3:1. |
| NFR-05 | Performance | The website shall achieve a Lighthouse mobile performance score of at least 80 under documented test conditions. |
| NFR-06 | Privacy | The website shall not publicly expose sensitive personal information or private documents. |
| NFR-07 | Security | The deployed website shall use HTTPS and contain no exposed passwords, tokens, or credentials. |
| NFR-08 | Maintainability | Website structure, styling, functionality, and translation data shall be organized into clearly defined files. |
| NFR-09 | Compatibility | The website shall function correctly in at least two modern web browsers. |
| NFR-10 | Reliability | The website shall remain usable when local storage is unavailable and shall contain no broken essential links or missing assets. |

## 7. User Stories

| ID | User Story | Related Requirements |
|---|---|---|
| US-01 | As a visitor, I want to view a personal introduction so that I can understand the purpose of the website. | FR-01 |
| US-02 | As a visitor, I want to navigate between sections so that I can easily find relevant information. | FR-02, NFR-02 |
| US-03 | As an instructor, I want to explore educational information so that I can understand the student's academic background. | FR-03, FR-04 |
| US-04 | As a recruiter, I want to view projects and technical skills so that I can evaluate the student's competencies. | FR-05, FR-06 |
| US-05 | As an international visitor, I want to switch between four languages so that I can understand the website content. | FR-10, FR-11, FR-16 |
| US-06 | As a returning visitor, I want my language preference to be remembered so that I do not need to select it again. | FR-12 |
| US-07 | As a mobile visitor, I want a responsive interface so that I can comfortably use the website on my smartphone. | FR-13, NFR-01 |
| US-08 | As a recruiter, I want to access professional contact information so that I can communicate with the website owner. | FR-14 |
| US-09 | As a privacy-conscious visitor, I want to understand how information is handled so that I can use the website confidently. | FR-15, NFR-06, NFR-07 |
| US-10 | As a visitor, I want to explore achievements, activities, interests, and future plans so that I can better understand the student's personality and goals. | FR-07, FR-08, FR-09 |
| US-11 | As a keyboard user, I want accessible navigation so that I can use the website without a mouse. | NFR-03, NFR-04 |
| US-12 | As a visitor, I want a fast and reliable website so that I can access information without technical difficulties. | NFR-05, NFR-09, NFR-10 |
| US-13 | As the website owner, I want an organized codebase so that I can maintain and update my portfolio easily. | NFR-08 |

## 8. Acceptance Criteria

### AC-01 — Personal Introduction

- Related user story: US-01
- Given: The website is available.
- When: The visitor opens the home page.
- Then: The personal introduction is displayed.

### AC-02 — Navigation

- Related user story: US-02
- Given: The website is open.
- When: The visitor selects a navigation item.
- Then: The corresponding section is displayed.

### AC-03 — Education

- Related user story: US-03
- Given: The website is open.
- When: The visitor opens Education.
- Then: University, school, major, and coursework are displayed.

### AC-04 — Projects and Skills

- Related user story: US-04
- Given: The website is open.
- When: The visitor opens Projects and Skills.
- Then: Accurate project descriptions and technical skills are displayed.

### AC-05 — Language Switching

- Related user story: US-05
- Given: Any main section is open.
- When: The visitor selects KK, RU, EN, or IT.
- Then: All essential content and interface elements change to the selected language without losing the current section.

### AC-06 — Language Persistence

- Related user story: US-06
- Given: A language has been selected and storage is available.
- When: The visitor refreshes or revisits the website.
- Then: The selected language is restored.

### AC-07 — Responsive Layout

- Related user story: US-07
- Given: The website is opened at supported screen widths.
- When: The visitor navigates through the website.
- Then: The layout remains readable without unintended horizontal scrolling, and mobile navigation works.

### AC-08 — Professional Links

- Related user story: US-08
- Given: The website is open.
- When: The visitor selects a professional contact link.
- Then: The correct external destination or contact method opens.

### AC-09 — Privacy Statement

- Related user story: US-09
- Given: The deployed website is available.
- When: The visitor accesses Contact and Privacy.
- Then: A clear privacy statement is displayed.

### AC-10 — Personal Background

- Related user story: US-10
- Given: The website is open.
- When: The visitor accesses personal background sections.
- Then: Achievements, hobbies, activities, and future plans are displayed.

### AC-11 — Keyboard Accessibility

- Related user story: US-11
- Given: The website is open.
- When: The visitor navigates using the keyboard.
- Then: Interactive elements remain accessible with visible focus indicators.

### AC-12 — Performance

- Related user story: US-12
- Given: The deployed website is available.
- When: A Lighthouse mobile audit is performed.
- Then: The performance score is at least 80.

### AC-13 — Localized Metadata

- Related user story: US-05
- Given: The website is displayed in one language.
- When: The visitor selects another language.
- Then: The page title, metadata, and HTML language attribute are updated correctly.

### AC-14 — Privacy and Security

- Related user story: US-09
- Given: The website is deployed.
- When: The connection and public source files are inspected.
- Then: HTTPS is available, and no sensitive data or credentials are exposed.

### AC-15 — Storage Failure Handling

- Related user story: US-12
- Given: Local storage is unavailable.
- When: The visitor opens or uses the website.
- Then: Essential website functionality remains available.

### AC-16 — Browser Compatibility

- Related user story: US-12
- Given: Two modern browsers are available.
- When: The website is tested in both browsers.
- Then: Essential functionality, links, and assets work correctly.

### AC-17 — Color Contrast

- Related user story: US-11
- Given: Website colors are implemented.
- When: Text contrast is evaluated.
- Then: Normal and large text satisfy the defined contrast requirements.

### AC-18 — Code Maintainability

- Related user story: US-13
- Given: The source repository is available.
- When: The files and documentation are inspected.
- Then: HTML, CSS, JavaScript, and translation data are clearly organized.

## 9. Website Structure

The website shall follow a single-page architecture.

Main sections:

1. Home
2. About Me
3. Education
   - University
   - Previous school
   - Coursework
4. Technical Skills
5. Projects
6. Experience and Activities
   - Achievements
   - Professional development
   - Volunteering
   - Hobbies
7. Future Plans
8. Contact
   - GitHub
   - LinkedIn
   - Privacy statement

Global components:

- Header
- Navigation menu
- Language selector
- Footer

## 10. Personal Content

### Personal Information

- Full name: Dilnaz Tubekbayeva
- University: KBTU
- School: SITE
- Major: Information Systems
- Hometown: Kostanay, Kazakhstan
- Current university location: Almaty, Kazakhstan
- Previous school: School No. 23, Kostanay

### Academic Subjects

- Object-Oriented Programming
- Web Development
- Enterprise Architecture
- Statistics
- English (B2)

### Technical Skills

Programming languages:

- C#
- C++
- Java
- Python

Frameworks:

- Django

Databases:

- MySQL

Professional development:

- .NET Development

### Academic Projects

#### University Management System

A console-based academic application demonstrating
object-oriented programming principles.

#### Online Book Platform

A web-based platform designed for discovering, searching,
reading, and purchasing books.

#### Food Delivery System

A web application designed for online food ordering
and delivery.

Do not invent project technologies, features, results,
or repository links.

### Professional Development

- EPAM .NET Development course — In Progress
- English proficiency — B2

Do not claim completion of the EPAM course
or receipt of a certificate.

### Hobbies and Activities

- Reading books
- Listening to music
- Volunteering at Almaty Marathon

### Future Plans

Become a .NET Developer and improve knowledge of C#,
backend development, databases, and software architecture.

Gain practical software development experience.

### Professional Links

GitHub:
https://github.com/Dilnaz-tdg

LinkedIn:
https://www.linkedin.com/in/dilnaz-tubekbayeva-9b7611448/

## 11. Multilingual Requirements

Supported languages:

| Language | Code | Selector |
|---|---|---|
| English | en | EN |
| Russian | ru | RU |
| Kazakh | kk | KK |
| Italian | it | IT |

English is the default language.

All essential website content must be translated:

- Navigation
- Headings
- Personal information
- Academic subjects
- Project descriptions
- Buttons
- Accessibility labels
- Image alternative text
- Privacy statement
- Page title
- Page metadata

Implementation rules:

- Use UTF-8 encoding.
- Update the HTML lang attribute dynamically.
- Keep translation data separate from application logic.
- Use identical translation keys across all four languages.
- Preserve the current section when switching languages.
- Save the selected language using LocalStorage.
- Handle unavailable LocalStorage gracefully.
- Use English if no valid language preference exists.

## 12. Visual Design

Design concept: Modern Editorial × Dusty Rose

The visual style should be elegant, professional,
minimalist, personal, and contemporary.

### Color Palette

| Color | HEX | Purpose |
|---|---|---|
| Warm Ivory | #FAF7F4 | Primary background |
| Soft Blush | #F0E3E8 | Secondary background |
| Dusty Rose | #AC7389 | Decorative accents |
| Muted Plum | #85566D | Interactive elements |
| Warm Taupe | #D6C6B8 | Borders and details |
| Muted Mauve | #67565E | Secondary text |
| Deep Plum | #352A32 | Main text and headings |

Use Warm Ivory as the dominant background color.

Dusty Rose should primarily be used for decorative accents.
Use darker colors for text and interactive elements
to satisfy accessibility contrast requirements.

### Typography

Preferred heading fonts:

- Playfair Display
- Cormorant Garamond

Preferred body font:

- Inter

Provide appropriate fallback fonts for all supported
languages, including Kazakh characters.

Document external font sources and licenses.

### Visual Elements

- Minimalist personal logo: dt.
- Large editorial hero heading
- Arched profile photograph frame
- Generous whitespace
- Elegant serif headings
- Clean sans-serif body text
- Education timeline
- Technical skill tags
- Project cards
- Thin decorative lines
- Subtle geometric details
- Smooth transitions
- Lightweight scroll-reveal animations

Animations must respect reduced-motion preferences.

### Desktop Layout

- Horizontal navigation
- Visible four-language selector
- Two-column hero section
- Personal introduction on the left
- Profile photograph on the right
- Multi-column project cards
- Clearly separated content sections

### Mobile Layout

- Accessible hamburger navigation
- Visible language selector
- Single-column content arrangement
- Profile photograph above the introduction
- Vertically stacked project cards
- Readable typography
- Accessible touch controls

### Design Restrictions

- No generic developer templates.
- No neon colors.
- No excessive gradients.
- No distracting animations.
- No fabricated screenshots.
- No photographs of unrelated people.
- No unnecessary decorative elements.

## 13. Privacy and Ethics

The website must not publicly disclose:

- Student ID
- Personal phone number
- Home address
- Academic grades
- Private documents
- Passwords
- Access tokens
- Unauthorized personal information about other people
- Private photographs

The website must not use:

- User registration
- Authentication
- Contact forms
- Visitor tracking scripts
- Advertising scripts
- Unnecessary data collection

Only approved personal photographs and project materials
may be published.

External assets must have documented sources,
ownership, and applicable licenses.

All AI-generated personal claims must be manually reviewed.

Do not fabricate qualifications, achievements,
certifications, or professional experience.

## 14. Privacy Statement

This website is a personal academic and professional
portfolio. It does not require user registration or
collect personal information through forms.

Browser local storage is used only to remember the
selected language.

External platforms and the hosting provider may process
technical information according to their own privacy
policies.

Provide this statement in all four supported languages.

Review the statement against the final implementation
before deployment.

## 15. Proposed Repository Structure

personal-portfolio/
  index.html
  css/
    style.css
  js/
    main.js
    translations.js
  assets/
    images/
    icons/
  docs/
    requirements.md
    sitemap.png
    sitemap.mmd
    desktop_wireframe.png
    mobile_wireframe.png
    use_case_diagram.puml
    component_diagram.puml
  README.md
  AGENTS.md
  THIRD_PARTY_LICENSES.md
  .gitignore

## 16. Technical Implementation Constraints

- Use semantic HTML5.
- Use maintainable CSS3.
- Use vanilla JavaScript.
- Keep content, presentation, and functionality separate.
- Use relative file paths.
- Avoid unnecessary dependencies.
- Do not use React, Vue, or other JavaScript frameworks.
- Do not require a custom server-side application.
- Ensure compatibility with static InfinityFree hosting.
- Use meaningful variable and function names.
- Preserve the existing requirements and design documents.
- Document any architectural changes.
- Do not expose private data in the public repository.

## 17. Testing Requirements

Create a requirements traceability matrix mapping
each acceptance criterion to a test case and result.

Execute at least 12 tests covering:

- Personal content
- Navigation
- Four-language switching
- Language persistence
- Responsive desktop layout
- Responsive mobile layout
- Professional links
- Keyboard accessibility
- Color contrast
- Browser compatibility
- Error handling
- LocalStorage failure
- Performance
- Privacy and security
- Deployed website functionality

Contact form and authentication tests are not applicable
because these features are excluded from the project scope.

Perform manual user testing with at least one other person.

Record:

- Test ID
- Related requirement
- Acceptance criterion
- Test steps
- Expected result
- Actual result
- Pass or Fail status
- Evidence
- Identified defects
- Applied corrections
- Retesting results

Never claim that a test passed unless it was executed.

## 18. AI-Assisted Development Workflow

Use OpenAI Codex as the primary AI coding agent.

Preserve at least six meaningful AI exchanges covering:

- Planning
- Implementation
- Testing
- Debugging
- Refactoring
- Code review

Record exact prompts, complete responses, tool names,
model names when visible, dates, and human evaluations.

Perform an agentic code review covering:

- Functional requirements
- Security
- Privacy
- Accessibility
- Maintainability

Document at least:

- Three accepted AI suggestions
- One corrected AI suggestion
- One rejected AI suggestion

Every decision must include reasoning and evidence.

## 19. Repository Documentation

README.md must include:

- Project overview
- Main features
- Technology stack
- Repository structure
- Local execution instructions
- Deployment instructions
- Known limitations

AGENTS.md must include:

- Project scope
- Technical constraints
- Development commands
- Coding conventions
- Privacy restrictions
- Acceptance criteria
- Testing instructions
- AI review instructions

THIRD_PARTY_LICENSES.md must document:

- External assets
- Fonts
- Icons
- Libraries
- Sources
- Applicable licenses

Use meaningful Git commits throughout development.

Do not fabricate commit history.

## 20. Deployment Requirements

- Deploy using InfinityFree hosting.
- Use a free InfinityFree subdomain.
- Enable HTTPS.
- Do not purchase hosting or a domain.
- Test the publicly accessible website.
- Verify all four languages.
- Verify navigation, links, and media assets.
- Verify desktop and mobile layouts.
- Record the public URL.
- Record the final commit identifier.
- Record the launch date.
- Tag or archive the final release.
- Document known hosting limitations.

## 21. Definition of Done

The project is complete when:

- All essential functional requirements are implemented.
- Non-functional requirements have been evaluated.
- All four language versions are complete.
- Desktop and mobile layouts function correctly.
- Essential navigation and professional links work.
- No unauthorized personal information is exposed.
- No essential assets are missing.
- Source code is organized and documented.
- Required tests have been executed.
- Identified defects and corrections are documented.
- AI interactions and code review evidence are preserved.
- The public website is accessible through HTTPS.
- The final release is recorded in version control.
