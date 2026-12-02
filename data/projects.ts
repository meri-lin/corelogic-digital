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
  /* ===== Të shtuara nga linqet e YouTube ===== */
  {
    slug: 'ent-clinic-tvc',
    title: 'ENT Clinic TVC',
    category: 'production',
    youtubeId: 'BPqX7Iv5-5U',
  },
  {
    slug: 'splendent-dental',
    title: 'Klinika Dentare Splendent',
    category: 'production',
    youtubeId: 'QuYmT_V--ck',
  },
  {
    slug: 'dental-leader-corsi',
    title: 'Dental Leader Corsi',
    category: 'production',
    youtubeId: 'ec7TCAgTHRI',
    start: 532,
  },
  {
    slug: 'diplomat-dental-center',
    title: 'Diplomat Dental Center',
    category: 'production',
    youtubeId: 'PV8r-RUYeN8',
  },
  {
    slug: 'welcome-in-elbasan',
    title: 'Welcome in Elbasan',
    category: 'production',
    youtubeId: 'TkZUe_O4j2k',
  },
  {
    slug: 'vila-landi-ksamil',
    title: 'Vila Landi, Ksamil',
    category: 'production',
    youtubeId: 'pG1Qjkd_dqE',
  },
  {
    slug: 'ionian-hotel-ksamil',
    title: 'Ionian Hotel, Ksamil',
    category: 'production',
    youtubeId: 'rsGlEiEtGhY',
  },
  {
    slug: 'hotel-nertili-sarande',
    title: 'Hotel Nertili, Sarandë',
    category: 'production',
    youtubeId: 'BsaLvnkfngw',
  },
  {
    slug: 'premium-hotel-beach',
    title: 'Premium Hotel Beach',
    category: 'production',
    youtubeId: 'CFkvI79MmV0',
  },
  {
    slug: 'vila-ujvara-ksamil',
    title: 'Hotel Restorant "Vila Ujvara", Ksamil',
    category: 'production',
    youtubeId: 'EfGFzuMT59I',
  },
  {
    slug: 'restorant-spiranca',
    title: 'Restorant Spiranca',
    category: 'production',
    youtubeId: 'S2fzCuUEyik',
  },
  {
    slug: 'blelor',
    title: 'Blelor',
    category: 'production',
    youtubeId: 'pEazfDPR9nY',
  },
  {
    slug: 'arteg-oferta-festive',
    title: 'Arteg, Oferta Festive',
    category: 'production',
    youtubeId: 'QP5FYDiQzbE',
  },
  {
    slug: 'parku-360-vr',
    title: 'Parku 360 VR',
    category: 'production',
    youtubeId: 'U4vUoeSDZTI',
  },
  {
    slug: 'vitrina-touch-screen',
    title: 'Vitrina Touch Screen, Greenterprise',
    category: 'production',
    youtubeId: 'viTLKgo0BN8',
  },
  {
    slug: 'greenterprise-x-pose',
    title: 'Greenterprise X-Pose',
    category: 'production',
    youtubeId: 'lAR1Fvk4dxo',
  },
  {
    slug: 'vitrina-dinamike',
    title: 'Vitrina Dinamike',
    category: 'production',
    youtubeId: 'uULrlp3-8MI',
  },
  {
    slug: 'manekini-virtual',
    title: 'Manekini Virtual, Greenterprise',
    category: 'production',
    youtubeId: 'KOuDYi_wTZY',
  },
  {
    slug: 'green-i-motion',
    title: 'Green I-Motion',
    category: 'production',
    youtubeId: 'PuEI4ldeyXk',
  },
  {
    slug: 'nano-resort-drone',
    title: 'Nano Resort, Drone Aerial',
    category: 'video-360',
    youtubeId: 'CvM3OYbrGiw',
    is360: true,
    description: 'Pamje 360° nga ajri me dron',
  },
  {
    slug: 'classroom-3102-hermes-2',
    title: 'Classroom 3102, Hermes 2: Business Plan (Ingrid Claes), KU Leuven',
    category: 'video-360',
    youtubeId: 'BwnA16uFcUA',
    is360: true,
  },
  {
    slug: 'classroom-3107-hermes-2',
    title:
      'Classroom 3107: Management of People and Organization (Anja Van den Brouck), KU Leuven',
    category: 'video-360',
    youtubeId: 'eWrHve_cKoI',
    is360: true,
  },
  {
    slug: 'ku-leuven-brussels-campus',
    title: 'KU Leuven Brussels Campus, Nearby Hotspots',
    category: 'video-360',
    youtubeId: 'OhaRVV83ZAI',
    is360: true,
  },
  {
    slug: 'manover-360-autoshkolla-hysa',
    title: 'Manover 360, Autoshkolla Hysa',
    category: 'virtual-tour',
    is360: true,
    youtubeId: 'sVKDGx0R1vw',
  },
];
