export const recipeTagIds = [
  'quick',
  'slow',
  'hands-off',
  'comfort',
  'seasonal',
  'light',
  'vegan',
  'street-food',
  'spicy',
  'dinner',
] as const;

export type RecipeTagId = (typeof recipeTagIds)[number];

export const recipeTags: Record<
  RecipeTagId,
  { label: string; description: string; color: string }
> = {
  quick: {
    label: 'Szybkie',
    description: 'Gotowe w kilkanaście minut — idealne, gdy masz mało czasu.',
    color: 'hsl(22, 90%, 56%)',
  },
  slow: {
    label: 'Długie gotowanie',
    description: 'Wymaga dłuższego czasu, ale odwdzięcza się głębią smaku.',
    color: 'hsl(272, 65%, 64%)',
  },
  'hands-off': {
    label: 'Samo się robi',
    description: 'Minimum pracy — piekarnik czy garnek przejmują robotę.',
    color: 'hsl(170, 68%, 45%)',
  },
  comfort: {
    label: 'Comfort food',
    description: 'Otulające, sycące dania na chłodniejsze dni.',
    color: 'hsl(12, 70%, 60%)',
  },
  seasonal: {
    label: 'Sezonowe',
    description: 'Wykorzystuje produkty w szczycie sezonu.',
    color: 'hsl(135, 55%, 45%)',
  },
  light: {
    label: 'Lekka',
    description: 'Delikatne potrawy idealne na lunch lub kolację.',
    color: 'hsl(84, 62%, 55%)',
  },
  vegan: {
    label: 'Wege',
    description: 'Roślinna propozycja bez składników pochodzenia zwierzęcego.',
    color: 'hsl(148, 60%, 45%)',
  },
  'street-food': {
    label: 'Street food',
    description: 'Klimat ulicznych stoisk i food trucków.',
    color: 'hsl(44, 92%, 55%)',
  },
  spicy: {
    label: 'Pikantne',
    description: 'Przyjemne ognia dodaje odpowiednia porcja przypraw.',
    color: 'hsl(8, 78%, 55%)',
  },
  dinner: {
    label: 'Kolacja',
    description: 'Świetny wybór na sycący wieczorny posiłek.',
    color: 'hsl(210, 70%, 50%)',
  },
};

export const emphasisTagOrder: RecipeTagId[] = ['quick', 'slow', 'hands-off'];
