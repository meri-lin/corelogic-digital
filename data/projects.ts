export type Category =
  | 'hotel'
  | 'real-estate'
  | 'clinic'
  | 'entertainment'
  | 'education';

export type Project = {
  slug: string;
  title: string;
  category: Category;
  youtubeId: string;
  start?: number; // sekonda ku fillon videoja
  is360?: boolean; // tregon badge-in 360°
  description?: string;
};

export const projects: Project[] = [
  {
    slug: 'ent-nose-remodeling',
    title: 'Rhinoplasty, Nose Remodeling at ENT Clinic Albania',
    category: 'clinic',
    youtubeId: 'z5bHhn3orkA',
    description: 'Një ndërhyrje e suksesshme',
  },
  {
    slug: 'ent-twin-sisters',
    title:
      'Rhinoplasty Surgery (Nose Job) at ENT Clinic Albania – Twin Sisters',
    category: 'clinic',
    youtubeId: 'DBOvEWQdEpA',
    description: 'Një ndërhyrje e suksesshme te dy motrat binjake',
  },
  {
    slug: 'green-coast',
    title: 'Green Coast Resort & Residences',
    category: 'real-estate',
    youtubeId: 'pNZ16OPQfw4',
    description: 'Pamje nga ajri me dron',
  },
  {
    slug: 'poligoni',
    title: 'Poligoni',
    category: 'entertainment',
    youtubeId: 'vcnbVAzwYS8',
    description: 'Eksperienca të reja që të japin emocione të forta',
  },
  {
    slug: 'nano-resort',
    title: 'Nano Resort & Bio Food',
    category: 'hotel',
    youtubeId: 'mFnhUeX3inY',
    start: 73,
    is360: true, // kontrollo nëse videoja është vërtet 360 në YouTube
    description: 'Virtual tour',
  },
  {
    slug: 'grote-aula',
    title: 'Grote Aula (Hermes 2, Floor -1, 1K216)',
    category: 'education',
    youtubeId: 'YChzOcxBeRE',
    is360: true,
    description: 'Virtual tour. Lëvize me mouse për të parë ambientin',
  },
];
