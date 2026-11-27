import type { Project } from '@/models/project';

/**
 * LOCAL QA FIXTURES ONLY (MCC_SANITY_MOCK=1). Not real project data: the sandbox the
 * redesign was built in cannot reach the Sanity API. Photos are real files from public/,
 * every text field is a placeholder marked "fixture".
 */
const fx = (
  n: number,
  name: string,
  sector: string,
  location: string,
  cover: string,
  images: string[],
  opts: Partial<Project> = {}
): Project => ({
  _id: `fixture-${n}`,
  projectName: `${name} (fixture)`,
  slug: { _type: 'slug', current: `fixture-${n}` },
  contentDetails: [
    { content: 'Fixture content heading', details: 'Fixture details text. Real copy comes from the Sanity Studio.' },
  ],
  constructionWorks: 'Fixture construction works text.',
  finishingWorks: 'Fixture finishing works text.',
  complementaryWorks: '',
  restaurantFinishingWorks: '',
  client: 'Fixture client',
  endDate: '2023-06-01',
  stillInProgress: false,
  coverImage: { url: cover, file: '' },
  images: images.map((url, i) => ({ _key: `${n}-${i}`, url, file: '' })),
  location,
  projectSector: sector,
  isHidden: false,
  project: { _key: '', url: '', file: '' },
  ...opts,
});

export const mockProjects: Project[] = [
  fx(1, 'Porto October', 'residential', 'Octobor', '/Porto-October/IMG_0053.JPG', ['/Porto-October/IMG_0044.JPG', '/Porto-October/IMG_0025.JPG', '/Porto-October/252.jpg', '/Porto-October/SAM_6832.jpg', '/Porto-October/IMG_2372ee.jpg']),
  fx(2, 'Administrative Building', 'administrative', 'New Administrative Capital', '/administrative-building.jpg', ['/Administrative-building/IMG-20241107-WA0010.jpg', '/Administrative-building/IMG-20241105-WA0012.jpg']),
  fx(3, 'Porto Said', 'touristic', 'Port-Said', '/Porto-Said/IMG-20200815-WA0059.jpg', ['/Porto-Said/IMG_0494.JPG', '/Porto-Said/IMG_0504.JPG', '/Porto-Said/IMG_0489.JPG'], { stillInProgress: true, endDate: '' }),
  fx(4, 'HUB Mall', 'commercial', 'New Cairo', '/HUB-Mall/WhatsApp Image 2025-01-02 at 8.52.59 PM.jpeg', ['/HUB-Mall/WhatsApp Image 2025-01-02 at 8.52.59 PM.jpeg']),
  fx(5, 'Sia Lagoons', 'touristic', 'North Coast', '/Sia-Lagoons/WhatsApp Image 2024-08-26 at 1.27.42 PM (3).jpeg', ['/Sia-Lagoons/WhatsApp Image 2024-08-26 at 1.27.42 PM (3).jpeg']),
  fx(6, 'Porto Minya', 'residential', 'Minya Governorate', '/Porto-Minya/building2.jpg', ['/Porto-Minya/building2.jpg']),
  fx(7, 'The Pearl', 'touristic', 'El-Ain Sokhna', '/The-Pearl/pearl.jpg', ['/The-Pearl/pearl.jpg']),
  fx(8, 'Oriental Weavers', 'service', 'El-Obour City', '/Oriental-Wavers/DSC00999.png', ['/Oriental-Wavers/DSC00999.png']),
  fx(9, 'Coral Sea', 'touristic', 'Sharm El-Sheikh', '/Coral-Sea/Layer 53 copy.png', ['/Coral-Sea/Layer 53 copy.png', '/Coral-Sea/Layer 54 copy.png', '/Coral-Sea/Layer 60.png']),
  fx(10, 'Porto Pyramids', 'residential', 'Giza', '/Porto-October/IMG_0044.JPG', ['/Porto-October/IMG_0044.JPG']),
  fx(11, 'Mansoura', 'residential', 'New Mansoura', '/mansoura.jpg', ['/mansoura.jpg']),
  fx(12, 'Nyoum Mostakbal', 'residential', 'Mostakbel City', '/Porto-October/IMG_0054.JPG', ['/Porto-October/IMG_0054.JPG']),
  fx(13, 'Porto New Cairo', 'commercial', 'New Cairo', '/Porto-October/IMG_0045.JPG', ['/Porto-October/IMG_0045.JPG']),
  fx(14, 'Hidden project', 'commercial', 'Giza', '/building1.jpg', ['/building1.jpg'], { isHidden: true }),
];
