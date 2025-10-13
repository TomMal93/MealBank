export const messages = {
  common: {
    brandName: 'MealBank',
  },
  layout: {
    base: {
      defaultTitle: 'MealBank — przepisy na wyciągnięcie ręki',
      defaultDescription: 'Odkrywaj ulubione przepisy i zapisuj je w swoim cyfrowym banku smaków.',
      initThemeError: 'Nie udało się zainicjować motywu',
    },
  },
  themeToggle: {
    ariaLabel: 'Przełącz motyw',
    label: 'Motyw',
    noButtonWarning: 'Theme toggle could not find its button element.',
    storageWarning: 'Theme toggle could not access persistent storage.',
  },
  hero: {
    eyebrow: 'twój cyfrowy skarbiec smaków',
    headline: 'Przepisy, które zawsze trafiają w punkt.',
    description:
      'MealBank to przestrzeń, w której przechowasz ulubione potrawy, odkryjesz nowe inspiracje i przygotujesz menu na każdy dzień — bez chaosu i zgadywania.',
    primaryCta: 'Zobacz przepisy',
    secondaryCta: 'Poznaj MealBank',
    searchLabel: 'Wyszukaj przepis',
    searchPlaceholder: 'Na co masz dziś ochotę?',
    searchSubmit: 'Szukaj',
    featuredPrefix: 'Na dziś polecamy:',
    imageAlt: 'Stół pełen świeżych składników: zioła, oliwa i sezonowe warzywa',
  },
  home: {
    intro: {
      heading: 'Buduj swoją kolekcję smaku',
      paragraphOne:
        'Dzięki kolekcjom opartym na MDX łatwo połączysz listy składników, wskazówki oraz swoje notatki w spójną historię każdej potrawy. Zacznij od ulubionych przepisów i rozwijaj je z czasem.',
      paragraphTwo:
        'Każdy tekst możesz wzbogacić o zdjęcia, listy kroków i ciekawostki — a MealBank zadba o to, żeby wyglądały doskonale w jasnym i ciemnym motywie.',
    },
    featured: {
      label: 'ulubiony przepis',
    },
  },
  recipeDetail: {
    backToList: 'Wróć do listy',
    heroAlt: (title: string) => `Ilustracja przepisu ${title}`,
  },
  recipeCard: {
    viewRecipeAriaLabel: (title: string) => `Zobacz przepis ${title}`,
  },
  recipesList: {
    seo: {
      title: 'MealBank — przepisy',
      description: 'Przeglądaj kolekcję wizualnych inspiracji MealBank.',
    },
    header: {
      eyebrow: 'zainspiruj się',
      title: 'Nasza kolekcja smaków',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lacinia orci nec nibh consectetur, nec luctus risus consequat. Przejrzyj propozycje i wybierz coś dla siebie.',
    },
    cards: [
      {
        title: 'Aksamitna fantazja dyniowa',
        excerpt:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer feugiat, metus in dictum commodo, erat nulla.',
        tags: ['seasonal', 'comfort', 'hands-off', 'slow'],
        href: '/recipes/kremowy-krem-z-dyni',
      },
      {
        title: 'Słoneczna sałatka o poranku',
        excerpt:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus a mattis urna. Cras gravida eu urna ut fermentum.',
        tags: ['quick', 'vegan', 'light'],
        href: '/recipes/przejrzysta-wiosenna-salatka',
      },
      {
        title: 'Tacos pełne wiosennej energii',
        excerpt:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse luctus diam sed velit laoreet elementum.',
        tags: ['street-food', 'vegan', 'spicy', 'dinner', 'hands-off'],
        href: '/recipes/pikantne-tacos-z-kalafiora',
      },
    ],
  },
  recipesByTag: {
    title: (tag: string) => `MealBank — ${tag}`,
    description: (tag: string) => `Przepisy oznaczone tagiem ${tag}.`,
    heading: (tag: string) => `${tag} • inspiracje`,
    defaultDescription: (tag: string) => `Zebraliśmy wszystkie przepisy oznaczone jako ${tag}, abyś szybko znalazł coś w tym klimacie.`,
    backToList: 'Wróć do listy przepisów',
    empty: (tag: string) => `Jeszcze nie mamy przepisów z tagiem ${tag} — daj nam chwilkę!`,
  },
} as const;

export type Messages = typeof messages;
