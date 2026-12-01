const root = document.documentElement;
const languageChoice = document.getElementById('language-choice');
const themeChoice = document.getElementById('theme-choice');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

const translations = [
  ...Array.from(document.querySelectorAll('[data-de]'), element => ({
    en: element.textContent,
    de: element.dataset.de,
    set: value => { element.textContent = value; }
  })),
  ...['alt', 'aria-label'].flatMap(attribute => {
    const dataAttribute = attribute === 'alt' ? 'data-de-alt' : 'data-de-label';
    return Array.from(document.querySelectorAll(`[${dataAttribute}]`), element => ({
      en: element.getAttribute(attribute),
      de: element.getAttribute(dataAttribute),
      set: value => element.setAttribute(attribute, value)
    }));
  })
];
const languageBlocks = document.querySelectorAll('[data-language]');
const originalTitle = document.title;

function setLanguage(language) {
  root.lang = language;
  languageChoice.value = language;
  translations.forEach(translation => translation.set(translation[language]));
  languageBlocks.forEach(block => { block.hidden = block.dataset.language !== language; });
  document.title = language === 'de' ? document.body.dataset.titleDe : originalTitle;
}

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  themeChoice.setAttribute('aria-pressed', String(dark));
}

let language = 'en';
try {
  if (localStorage.getItem('photo-language') === 'de') language = 'de';
} catch {}
setLanguage(language);
syncTheme();
document.getElementById('site-preferences').hidden = false;

languageChoice.addEventListener('change', () => {
  setLanguage(languageChoice.value);
  remember('photo-language', languageChoice.value);
});

themeChoice.addEventListener('click', () => {
  root.dataset.theme = themeChoice.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  remember('photo-theme', root.dataset.theme);
  syncTheme();
});

systemTheme.addEventListener('change', syncTheme);
