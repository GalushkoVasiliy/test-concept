type TranslationObject = { [key: string]: TranslationValue };
type TranslationValue = string | TranslationObject;

const translations = {
  en: {
    home: {
      header: {
        about: 'About',
        share: 'Share',
        aboutMenu: {
          ourWhy: 'Our Why',
          gettingStarted: 'Getting Started',
          biasRatings: 'Bias Ratings',
          notBigTech: 'Not Big Tech',
        },
      },
      hero: {
        titleLine: 'The AI search tool',
        titleEmphasis: 'built for ',
        titleAccent: 'the full truth',
      },
      search: {
        placeholder: 'Anonymously search the web',
      },
      footer: {
        latestNews: 'Latest News',
      },
      web: {
        errorTitle: 'Unable to load the feed.',
        openInBrowser: 'Open in browser',
      },
      menu: {
        searchPlaceholder: 'Try a search...',
        signUp: 'Sign Up',
        logIn: 'Log In',
        freespokeSearch: 'Freespoke Search',
        trendingNews: 'Trending News',
        aboutFreespoke: 'About Freespoke',
        moreResources: 'More Resources',
        premiumOff: 'Premium Off',
        darkMode: 'Dark Mode',
      },
    },
  },
} as const;

type LocaleKey = keyof typeof translations;

const getLocale = (): LocaleKey => 'en';

const getTranslation = (path: string): string => {
  const locale = getLocale();
  const parts = path.split('.');
  let current: TranslationValue = translations[locale];

  for (const part of parts) {
    if (typeof current !== 'object' || current === null || !(part in current)) {
      return path;
    }
    current = (current as TranslationObject)[part];
  }

  return typeof current === 'string' ? current : path;
};

export const t = (path: string): string => getTranslation(path);
