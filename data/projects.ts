export type Category = 'production' | 'video-360' | 'virtual-tour';

export type Project = {
  slug: string;
  title: string;
  category: Category;
  youtubeId?: string; // opsional: projektet me tourUrl nuk kanë YouTube
  start?: number; // sekonda ku fillon videoja
  is360?: boolean; // tregon badge-in 360°
  description?: string;
  tourUrl?: string; // link i jashtëm i turit
  image?: string; // foto për kartën, kur nuk ka YouTube
};

export const projects: Project[] = [
  {
    slug: 'ent-nose-remodeling',
    title: 'Rhinoplasty, Nose Remodeling at ENT Clinic Albania',
    category: 'production',
    youtubeId: 'z5bHhn3orkA',
    description: 'Një ndërhyrje e suksesshme',
  },
  {
    slug: 'ent-twin-sisters',
    title:
      'Rhinoplasty Surgery (Nose Job) at ENT Clinic Albania – Twin Sisters',
    category: 'production',
    youtubeId: 'DBOvEWQdEpA',
    description: 'Një ndërhyrje e suksesshme te dy motrat binjake',
  },
  {
    slug: 'green-coast',
    title: 'Green Coast Resort & Residences',
    category: 'production',
    youtubeId: 'pNZ16OPQfw4',
    description: 'Pamje nga ajri me dron',
  },
  {
    slug: 'poligoni',
    title: 'Poligoni',
    category: 'production',
    youtubeId: 'vcnbVAzwYS8',
    description: 'Eksperienca të reja që të japin emocione të forta',
  },
  {
    slug: 'nano-resort',
    title: 'Nano Resort & Bio Food',
    category: 'video-360',
    youtubeId: 'mFnhUeX3inY',
    start: 73,
    is360: true, // kontrollo nëse videoja është vërtet 360 në YouTube
    description: 'Tur virtual',
  },
  {
    slug: 'grote-aula',
    title: 'Grote Aula (Hermes 2, Floor -1, 1K216)',
    category: 'video-360',
    youtubeId: 'YChzOcxBeRE',
    is360: true,
    description: 'Tur virtual. Lëvizeni me mouse për të parë ambientin',
  },
  {
    slug: 'nga-group',
    title: 'The Illyrian Marble - NGA GROUP',
    category: 'production',
    youtubeId: 'mfh5-QiWeKk',
    start: 2,
    description: 'The Illyrian Marble - NGA GROUP',
  },
  {
    slug: 'terrace-hermes-2-floor-1',
    title: 'Terrace, Hermes 2, Floor 1',
    category: 'virtual-tour',
    is360: true,
    youtubeId: 'VuyywWTE2EI',
    description: 'Hyni brenda dhe lëvizeni me mouse për të parë ambientin',
  },
  {
    slug: 'ent-clinic-virtual-tour',
    title: 'ENT Clinic Albania',
    category: 'virtual-tour',
    is360: true,
    tourUrl: 'https://entclinic.al/ENT2.html',
    image: '/projects/ent-clinic.png',
    description: 'Hyni brenda klinikës dhe lëvizeni me mouse',
  },
  {
    slug: 'restorant-dreri',
    title: 'Restorant Dreri',
    category: 'video-360',
    youtubeId: 'c_0nJ-hBev8',
    description: 'Hyni brenda dhe lëvizeni me mouse për të parë ambientin',
  },
  {
    slug: 'welocome-to-albania',
    title: 'rivierashqiptare',
    category: 'production',
    youtubeId: 'AxBtyOtq_R0',
    description: 'VISIT ALBANIA',
  },
  {
    slug: 'sophie-caffe',
    title: 'Sophie Caffe',
    category: 'video-360',
    youtubeId: 'dXrmA6oIPyA',
    description: 'Çdo moment në Sophie Caffe, është një moment lumturie.',
  },
  {
    slug: 'promotional-message',
    title: 'Promotional Message',
    category: 'production',
    youtubeId: '-s9B7WQzrgg',
    description: 'Promotional Message by Greenterprise ',
  },
  {
    slug: 'dea-studio',
    title: 'Dea Studio',
    category: 'production',
    youtubeId: 'fAR49KGvZ7g',
    description: 'Dea Studio - ZEMRA E RIVIERES ',
  },
  {
    slug: 'ku-leuven',
    title: 'KU Leuven Virtual Tour',
    category: 'virtual-tour',
    is360: true,
    youtubeId: 'lhm_bwKCkdg',
    description: 'Hyni brenda dhe lëvizeni me mouse për të parë ambientin',
  },
  {
    slug: 'xheko-imperial',
    title: 'Xheko Imperial',
    category: 'virtual-tour',
    is360: true,
    youtubeId: 'TklkLwh7SGc',
    description: 'XHEKO IMPERIAL VIRTUAL TOUR, TIRANA, ALBANIA',
  },
  {
    slug: 'restorant-pizzeria-abiori',
    title: 'RESTAURANT PIZZERIA ABIORI ',
    category: 'video-360',
    youtubeId: 'N84QTVtcjyo',
    description:
      'Perfect place, wonderful people, tasty kitchen and excellent service.',
  },
];
