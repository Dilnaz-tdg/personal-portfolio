const languagePicker = document.querySelector('#language');
const description = document.querySelector('meta[name="description"]');
const textNodes = document.querySelectorAll('[data-i18n]');
const labelledNodes = document.querySelectorAll('[data-label]');
const translatedImages = document.querySelectorAll('[data-alt]');
const sections = [...document.querySelectorAll('main > section')];
const home = document.querySelector('#home');
const backToTop = document.querySelector('.back-to-top');
const header = document.querySelector('.site-header');
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const controls = document.querySelector('.controls');
const compact = matchMedia('(max-width: 68rem)');
const storageKey = 'portfolio-language';

function readLanguage() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function applyLanguage(language, preservePosition = false) {
  const words = translations[language];
  const headerBottom = header.getBoundingClientRect().bottom;
  const currentSection = preservePosition &&
    [...sections].reverse().find(section => section.getBoundingClientRect().top <= headerBottom + 12);
  const offset = currentSection && currentSection.getBoundingClientRect().top - headerBottom;

  document.documentElement.lang = language;
  document.title = words.title;
  description.content = words.description;
  languagePicker.value = language;

  for (const node of textNodes) node.textContent = words[node.dataset.i18n];
  for (const node of labelledNodes) node.setAttribute('aria-label', words[node.dataset.label]);
  for (const img of translatedImages) img.alt = words[img.dataset.alt];

  if (currentSection) {
    const newBottom = header.getBoundingClientRect().bottom;
    const visibleOffset = Math.max(offset, 12 - currentSection.offsetHeight);
    window.scrollBy({
      top: currentSection.getBoundingClientRect().top - newBottom - visibleOffset,
      behavior: 'instant',
    });
  }
}

const savedLanguage = readLanguage();
applyLanguage(Object.hasOwn(translations, savedLanguage) ? savedLanguage : 'en');
languagePicker.hidden = false;

languagePicker.addEventListener('change', () => {
  const language = languagePicker.value;
  if (!Object.hasOwn(translations, language)) return;
  applyLanguage(language, true);
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The current selection continues to work when storage is blocked.
  }
});

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.hidden = compact.matches && !open;
}

function syncMenu() {
  const focusWasInMenu = navigation.contains(document.activeElement);
  if (compact.matches) controls.after(navigation);
  else controls.before(navigation);
  setMenu(false);
  menu.hidden = !compact.matches;
  if (compact.matches && focusWasInMenu) menu.focus();
}

syncMenu();
compact.addEventListener('change', syncMenu);

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') === 'false');
});

header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !compact.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(link.hash.slice(1));
  setMenu(false);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

function syncBackToTop() {
  backToTop.hidden = home.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom;
}

let activeNavigationLink;

function syncScrollControls() {
  syncBackToTop();

  const headerEdge = header.getBoundingClientRect().bottom + 20;
  const page = document.documentElement;
  const atBottom = window.scrollY > 0 && page.scrollHeight - page.clientHeight - window.scrollY <= 2;
  const current = atBottom ? sections.at(-1) :
    sections.findLast(section => section.getBoundingClientRect().top <= headerEdge) ?? home;
  const link = navigationLinks.find(item => item.hash === `#${current.id}`);
  if (link === activeNavigationLink) return;
  activeNavigationLink?.removeAttribute('aria-current');
  link.setAttribute('aria-current', 'location');
  activeNavigationLink = link;
}

syncScrollControls();
window.addEventListener('scroll', syncScrollControls, { passive: true });
window.addEventListener('resize', syncScrollControls);
window.addEventListener('pageshow', syncScrollControls);
languagePicker.addEventListener('change', syncScrollControls);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arriving');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });

  for (const section of [document.querySelector('#about'), document.querySelector('#projects')]) {
    observer.observe(section);
  }
}
