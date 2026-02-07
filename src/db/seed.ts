import { categories } from './schema';

// Main skating disciplines (9 categories)
export const mainDisciplines = [
  {
    id: 'artistico',
    name: 'Artistico',
    slug: 'pattini-artistici',
    description: 'Pattini per figure skating, pattinaggio artistico su ruote e danza',
    icon: '🎭',
    sort_order: 1,
  },
  {
    id: 'corsa',
    name: 'Corsa',
    slug: 'pattini-corsa',
    description: 'Pattini da corsa, speed skating e competizioni velocità',
    icon: '⚡',
    sort_order: 2,
  },
  {
    id: 'hockey',
    name: 'Hockey',
    slug: 'hockey-su-rotelle',
    description: 'Pattini da hockey su rotole e attrezzatura per hockey',
    icon: '🏒',
    sort_order: 3,
  },
  {
    id: 'derby',
    name: 'Derby',
    slug: 'roller-derby',
    description: 'Pattini da roller derby e attrezzatura per derby',
    icon: '⛔',
    sort_order: 4,
  },
  {
    id: 'skateboard',
    name: 'Skateboard',
    slug: 'skateboard',
    description: 'Skateboard, longboard e attrezzatura per skateboard',
    icon: '🛹',
    sort_order: 5,
  },
  {
    id: 'freestyle',
    name: 'Freestyle',
    slug: 'freestyle',
    description: 'Pattini per freestyle, slalom e tricks',
    icon: '🌀',
    sort_order: 6,
  },
  {
    id: 'aggressive',
    name: 'Aggressive',
    slug: 'aggressive',
    description: 'Pattini aggressive per grind, park e street skating',
    icon: '🔥',
    sort_order: 7,
  },
  {
    id: 'fitness',
    name: 'Fitness',
    slug: 'fitness',
    description: 'Pattini per fitness, allenamento e pattinaggio ricreativo',
    icon: '💪',
    sort_order: 8,
  },
  {
    id: 'ghiaccio',
    name: 'Ghiaccio',
    slug: 'pattini-ghiaccio',
    description: 'Pattini da ghiaccio per hockey, figura e ricreazione',
    icon: '❄️',
    sort_order: 9,
  },
];

// Common subcategories for all disciplines
export const subcategories = [
  // Artistico subcategories
  { id: 'artistico-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'artistico', sort_order: 1 },
  { id: 'artistico-telai', name: 'Telai', slug: 'telai', parent_id: 'artistico', sort_order: 2 },
  { id: 'artistico-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'artistico', sort_order: 3 },
  { id: 'artistico-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'artistico', sort_order: 4 },
  { id: 'artistico-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'artistico', sort_order: 5 },
  { id: 'artistico-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'artistico', sort_order: 6 },
  { id: 'artistico-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'artistico', sort_order: 7 },

  // Corsa subcategories
  { id: 'corsa-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'corsa', sort_order: 1 },
  { id: 'corsa-telai', name: 'Telai', slug: 'telai', parent_id: 'corsa', sort_order: 2 },
  { id: 'corsa-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'corsa', sort_order: 3 },
  { id: 'corsa-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'corsa', sort_order: 4 },
  { id: 'corsa-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'corsa', sort_order: 5 },
  { id: 'corsa-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'corsa', sort_order: 6 },
  { id: 'corsa-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'corsa', sort_order: 7 },

  // Hockey subcategories
  { id: 'hockey-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'hockey', sort_order: 1 },
  { id: 'hockey-telai', name: 'Telai', slug: 'telai', parent_id: 'hockey', sort_order: 2 },
  { id: 'hockey-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'hockey', sort_order: 3 },
  { id: 'hockey-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'hockey', sort_order: 4 },
  { id: 'hockey-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'hockey', sort_order: 5 },
  { id: 'hockey-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'hockey', sort_order: 6 },
  { id: 'hockey-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'hockey', sort_order: 7 },

  // Derby subcategories
  { id: 'derby-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'derby', sort_order: 1 },
  { id: 'derby-telai', name: 'Telai', slug: 'telai', parent_id: 'derby', sort_order: 2 },
  { id: 'derby-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'derby', sort_order: 3 },
  { id: 'derby-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'derby', sort_order: 4 },
  { id: 'derby-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'derby', sort_order: 5 },
  { id: 'derby-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'derby', sort_order: 6 },
  { id: 'derby-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'derby', sort_order: 7 },

  // Skateboard subcategories
  { id: 'skateboard-board', name: 'Skateboard completi', slug: 'skateboard-completi', parent_id: 'skateboard', sort_order: 1 },
  { id: 'skateboard-table', name: 'Tavole', slug: 'tavole', parent_id: 'skateboard', sort_order: 2 },
  { id: 'skateboard-trucks', name: 'Trucks', slug: 'trucks', parent_id: 'skateboard', sort_order: 3 },
  { id: 'skateboard-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'skateboard', sort_order: 4 },
  { id: 'skateboard-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'skateboard', sort_order: 5 },
  { id: 'skateboard-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'skateboard', sort_order: 6 },
  { id: 'skateboard-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'skateboard', sort_order: 7 },

  // Freestyle subcategories
  { id: 'freestyle-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'freestyle', sort_order: 1 },
  { id: 'freestyle-telai', name: 'Telai', slug: 'telai', parent_id: 'freestyle', sort_order: 2 },
  { id: 'freestyle-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'freestyle', sort_order: 3 },
  { id: 'freestyle-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'freestyle', sort_order: 4 },
  { id: 'freestyle-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'freestyle', sort_order: 5 },
  { id: 'freestyle-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'freestyle', sort_order: 6 },
  { id: 'freestyle-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'freestyle', sort_order: 7 },

  // Aggressive subcategories
  { id: 'aggressive-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'aggressive', sort_order: 1 },
  { id: 'aggressive-telai', name: 'Telai', slug: 'telai', parent_id: 'aggressive', sort_order: 2 },
  { id: 'aggressive-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'aggressive', sort_order: 3 },
  { id: 'aggressive-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'aggressive', sort_order: 4 },
  { id: 'aggressive-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'aggressive', sort_order: 5 },
  { id: 'aggressive-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'aggressive', sort_order: 6 },
  { id: 'aggressive-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'aggressive', sort_order: 7 },

  // Fitness subcategories
  { id: 'fitness-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'fitness', sort_order: 1 },
  { id: 'fitness-telai', name: 'Telai', slug: 'telai', parent_id: 'fitness', sort_order: 2 },
  { id: 'fitness-ruote', name: 'Ruote', slug: 'ruote', parent_id: 'fitness', sort_order: 3 },
  { id: 'fitness-cuscinetti', name: 'Cuscinetti', slug: 'cuscinetti', parent_id: 'fitness', sort_order: 4 },
  { id: 'fitness-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'fitness', sort_order: 5 },
  { id: 'fitness-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'fitness', sort_order: 6 },
  { id: 'fitness-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'fitness', sort_order: 7 },

  // Ghiaccio subcategories
  { id: 'ghiaccio-pattini', name: 'Pattini completi', slug: 'pattini-completi', parent_id: 'ghiaccio', sort_order: 1 },
  { id: 'ghiaccio-lamine', name: 'Lamine', slug: 'lamine', parent_id: 'ghiaccio', sort_order: 2 },
  { id: 'ghiaccio-abbigliamento', name: 'Abbigliamento', slug: 'abbigliamento', parent_id: 'ghiaccio', sort_order: 3 },
  { id: 'ghiaccio-protezioni', name: 'Protezioni', slug: 'protezioni', parent_id: 'ghiaccio', sort_order: 4 },
  { id: 'ghiaccio-accessori', name: 'Accessori', slug: 'accessori', parent_id: 'ghiaccio', sort_order: 5 },
];

// Combined array for easy seeding
export const allCategories = [
  ...mainDisciplines,
  ...subcategories,
];
