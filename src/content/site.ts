/**
 * All static site content (moved from the old src/Data/Data.tsx; wording unchanged).
 * Project data lives in Sanity (see src/libs/apis.ts).
 */

export const company = {
  name: 'Modern Construction Company',
  short: 'MCC',
  url: 'https://mcc-egy.com',
  email: 'webmail@mcc-egy.com',
  address: '52 El-Ansar, Ad Doqi, Dokki, Giza Governorate 3751060',
  mapsUrl:
    'https://www.google.com/maps/place/MCC+-+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A7%D9%84%D8%A7%D9%86%D8%B4%D8%A7%D8%A1%D8%A7%D8%AA+%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%D8%A9+%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA%E2%80%AD/@30.040874,31.198817,16z/data=!4m6!3m5!1s0x145847dfadab6abb:0x613111d2768cb9b8!8m2!3d30.0408737!4d31.1988167!16s%2Fg%2F11fkvym5s7?hl=en&entry=ttu&g_ep=EgoyMDI0MTIxMS4wIKXMDSoASAFQAw%3D%3D',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.860014100586!2d31.19624177468242!3d30.04087367492535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145847dfadab6abb%3A0x613111d2768cb9b8!2zTUNDIC0g2LTYsdmD2Kkg2KfZhNin2YbYtNin2KHYp9iqINin2YTYrdiv2YrYq9ipINmE2YTZhdmC2KfZiNmE2KfYqg!5e0!3m2!1sen!2seg!4v1729085172479!5m2!1sen!2seg',
  facebook: 'https://www.facebook.com/MCCEGY1998?mibextid=rS40aB7S9Ucbxw6v',
  credit: { label: 'Site by', url: 'https://makend.vercel.app/' },
};

export type NavLink = { id: number; title: string; href: string };

export const Links: NavLink[] = [
  { id: 1, title: 'Home', href: '/' },
  { id: 2, title: 'About Us', href: '/about' },
  { id: 3, title: 'Services', href: '/services' },
  { id: 4, title: 'Projects', href: '/projects' },
  { id: 5, title: 'Contact Us', href: '/contact' },
];

/* ---------------- Home ---------------- */

export const HomeBackgrounds: string[] = [
  '/Vinci/Vinci (14).jpeg',
  '/LandingImages/IMG_0045.JPG',
  '/Administrative-building/IMG-20241107-WA0010.jpg',
  '/LandingImages/IMG_0053.JPG',
  '/The-Pearl/pearl.jpg',
  '/LandingImages/WhatsApp Image 2024-08-25 at 2.38.35 PM (3).jpeg',
  '/Porto-Sharm/IMG_20180422_112345.png',
  '/LandingImages/252.jpg',
  '/LandingImages/IMG-20200815-WA0059.jpg',
  '/LandingImages/IMG_0025.JPG',
  '/LandingImages/IMG_0044.JPG',
  '/LandingImages/IMG_0054.JPG',
  '/LandingImages/IMG_0494.JPG',
  '/LandingImages/SAM_6832.jpg',
  '/LandingImages/SAM_FFGG32.jpg',
  '/LandingImages/WhatsApp Image 2024-08-25 at 2.38.34 PM (2).jpeg',
];

export const hero = {
  eyebrow: 'We build your dreams',
  // "existence" is the accent word.
  titleBefore: 'From concept to completion, we craft your dreams into',
  titleAccent: 'existence',
};

export const Clients: string[] = [
  '/Logos/images..2.png',
  '/Logos/imagesss.png',
  '/Logos/Layer 59.png',
  '/Logos/Layer 60.png',
  '/Logos/Layer 61.png',
  '/Logos/images-removebg-preview.png',
  '/Logos/KaiSokhna-removebg-preview.png',
  '/Logos/SEO-ilcazar_Logo-Alternative-copy-4.png',
  '/Logos/Waterworld-removebg-preview.png',
  '/Logos/Layer 63.png',
  '/Logos/Layer 64.png',
  '/Logos/logo-2-white.png',
  '/Logos/logo-3-white.png',
  '/Logos/logo.png',
  '/Logos/logos neyoum-arab-03.png',
  '/Logos/misr_italia_properties_logo_003.png',
  '/Logos/october-03.png',
  '/Logos/porto said.png',
  '/Logos/montazalogo (2).png',
  '/Logos/porto_group.png',
  '/Logos/Sharming Inn Logo.png',
  '/Logos/OW1.png',
];

/** Counts from the original site. "Years" comes from the "For over 20 years" copy. */
export const CountsBox = [
  { id: 1, num: 20, title: 'Years' },
  { id: 2, num: 15, title: 'Clients' },
  { id: 3, num: 10, title: 'Cities' },
  { id: 4, num: 200, title: 'Employees' },
];

export const whoWeAre = {
  label: 'Who We Are',
  statement:
    'For over 20 years, MCC has transformed visions and concepts into steel, masonry, and concrete realities.',
  paragraphs: [
    'Our clients represent a broad spectrum of industries and business sectors, allowing us the opportunity to apply our extensive experiences, know-how, and passion for excellence to each specific project in order to successfully handle every challenge and special circumstance.',
    'With a well-respected track record behind us, and a solid outlook ahead, we’ve learned that our collaborative experiences with a variety of projects creates exceptional solutions and results for our clients.',
  ],
  images: [
    { src: '/Vinci/Vinci (5).jpeg', alt: 'Vinci project by MCC' },
    { src: '/Porto-October/IMG_20181016_161451.jpg', alt: 'Completed residential building by MCC' },
  ],
};

export const chairman = {
  title: 'Chairman Of Boards',
  subtitle: 'Building trust and excellence from the foundation up',
  blocks: [
    {
      heading: 'Key to our success',
      body: 'is developing long term relationships. Our aim is to achieve customer satisfaction by consistently delivering results on time and within budget reflecting the needs of all our stakeholders. This achievement to date is the result of the efforts of our highly dedicated and experienced project teams. Our approach allows for the project team you start with to be the team you celebrate with the successful completion of the project.',
      image: '/Coral-Sea/Layer 53 copy.png',
      alt: 'Coral Sea Project',
    },
    {
      heading: 'Our long term vision',
      body: 'We are passionate about fostering a strong, sustainable and profitable growth through which every stakeholder has an opportunity to attain quality of life. To make our vision a reality, we commit to delivering excellence and value across all levels of engagement.',
      image: '/Vinci/Vinci (8).jpeg',
      alt: 'Vinci building',
    },
  ],
};

/* ---------------- About ---------------- */

export const about = {
  heroImage: '/Porto-October/IMG_20171019_160406.jpg',
  heroTitle: ['We specialize in turning', 'your vision into reality...'],
  chairman: {
    label: 'Chairman Of Boards',
    heading: 'Key to our success,',
    body: 'is building long term relationships. Our aim is to achieve this with our clients’ by consistently delivering exceptional results that are on time and within budget reflecting the needs of our clients and end users. This achievement to date is the result of our highly dedicated and experienced project team. Our approach allows for the project team you start with to be the team that celebrates with you the successful completion of the project.',
    portrait: '/Eng-Magdy.png',
    name: 'Magdy Shaker Gabra',
    role: 'General Director',
  },
  vision: {
    label: 'Our Vision',
    image: '/Porto-October/20180203_132117.jpg',
  },
  mission: {
    label: 'Our Mission',
    heading: 'To achieve customer satisfaction,',
    body: 'maintain the highest levels of professionalism, honesty, and fairness with all our relative stakeholders; in addition to, growing continually through providing sustainable products, services, and solutions to markets we serve.',
    image: '/IMG-20211024-WA0014.jpg',
  },
};

/* ---------------- Services ---------------- */

export type Service = {
  id: number;
  num: string;
  slug: string;
  title: string;
  works: string;
  img: string;
  img2: string;
};

export const Services: Service[] = [
  {
    id: 1,
    num: '01',
    slug: 'concrete-works',
    title: 'Concrete work of all kinds',
    works:
      'Our concrete works are executed with meticulous adherence to the principles of project integration management, ensuring seamless coordination of scope, schedule, and quality. Leveraging high-grade materials and advanced construction methodologies, we deliver outputs that meet stakeholder requirements and conform to industry standards. Our deliverables include reinforced concrete structures, foundations, and pavements, each crafted to ensure durability and alignment with the defined project baselines.',
    img: '/construction-crane-concept-illustration.png',
    img2: '/Porto-October/IMG_0040.JPG',
  },
  {
    id: 2,
    num: '02',
    slug: 'infrastructure-works',
    title: 'Infrastructure Works',
    works:
      'Our infrastructure projects are managed through a structured approach to scope and schedule management, emphasizing comprehensive Work Breakdown Structures (WBS) and milestone tracking. We specialize in developing essential deliverables, such as roads, bridges, and utility systems, employing risk management techniques to mitigate project uncertainties. Quality assurance processes and continuous stakeholder engagement ensure that the outcomes align with the projects objectives and community impact assessments.',
    img: '/rb_109175.png',
    img2: '/Porto-October/15.jpg',
  },
  {
    id: 3,
    num: '03',
    slug: 'finishing-works',
    title: 'Finishing Works',
    works:
      'Our finishing works are governed by detailed project scope management and quality control plans, ensuring the final deliverables meet both functional and aesthetic requirements. From interior partitions and ceiling designs to exterior cladding and decorative finishes, our focus remains on stakeholder satisfaction and alignment with the project charter. Utilizing advanced resource scheduling and change management practices, we ensure the project achieves its intended objectives within the specified constraints.',
    img: '/46f9eb42-9260-49d1-a977-4b6d991cfad1-removebg-preview2.png',
    img2: '/Porto-October/IMG_2372ee.jpg',
  },
  {
    id: 4,
    num: '04',
    slug: 'electro-mechanical-works',
    title: 'Electro-Mechanical Works',
    works:
      'Electromechanical works are planned and executed using resource optimization techniques and robust procurement management strategies. Our team integrates mechanical and electrical deliverables, such as HVAC systems, electrical installations, and fire safety solutions, into cohesive project environments. Emphasizing compliance, safety standards, and value engineering, we ensure all systems align with the defined project constraints and deliver maximum efficiency and sustainability.',
    img: '/freepik__background__99288.png',
    img2: '/SwimmingPool2.jpg',
  },
  {
    id: 5,
    num: '05',
    slug: 'landscape-works',
    title: 'Landscape Works',
    works:
      'Our landscape works are executed through meticulous project planning and integration processes, ensuring alignment with the overall project charter and environmental management plans. Deliverables include hardscape and softscape installations, irrigation systems, and outdoor lighting solutions, each tailored to meet stakeholder expectations. Through effective resource leveling, risk mitigation strategies, and adherence to sustainability practices, we enhance the projects value by creating functional and aesthetically pleasing outdoor environments that align with the projects defined baselines.',
    img: '/40315-removebg-preview.png',
    img2: '/Landscape.jpg',
  },
];

export const servicesPage = {
  heroKicker: 'Building the future with',
  heroTitle: ['Comprehensive', 'Construction', 'Solutions'],
  heroImage: '/Porto-October/IMG_00449.JPG',
};

/* ---------------- Projects ---------------- */

export const FeaturedProject: string[] = [
  '/Vinci/Vinci (14).jpeg',
  '/Capital Hights.jpg',
  '/Sia-Lagoons/WhatsApp Image 2024-08-26 at 1.27.42 PM (3).jpeg',
  '/HUB-Mall/WhatsApp Image 2025-01-02 at 8.52.59 PM.jpeg',
  '/Vinci/Vinci (5).jpeg',
  '/Porto-October/SAM_6832.jpg',
  '/Porto-Said/IMG-20200815-WA0059.jpg',
  '/Oriental-Wavers/DSC00999.png',
  '/The-Pearl/pearl.jpg',
  '/Porto-October/252.jpg',
  '/Porto-October/IMG_0053.JPG',
  '/Porto-October/IMG_0044.JPG',
  '/administrative-building.jpg',
  '/Porto-October/IMG_2372ee.jpg',
];

export const projectsPage = {
  title: 'Our Projects',
  heading: 'What we have accomplished...',
  sub: 'From blueprints to grand openings, see our projects come to life',
};

/** Filter options from the original site. Values must match Sanity `location` strings exactly. */
export const projectSectors = ['All', 'Administrative', 'Commercial', 'Residential', 'Service', 'Touristic'];
export const projectLocations = [
  'All',
  'El-Obour City',
  'Giza',
  'Minya Governorate',
  'New Cairo',
  'New Mansoura',
  'Mostakbel City',
  'El-Ain Sokhna',
  'North Coast',
  'Octobor',
  'Port-Said',
  'Sharm El-Sheikh',
  'Suez Road Fifth Settlement',
  'New Administrative Capital',
];

/* ---------------- Contact / CTA ---------------- */

export const partnerCta = {
  title: 'Partner with us for success',
  body: 'Whether you have inquiries, project proposals, or feedback, we welcome your engagement as a valued partner in achieving project success...',
  image: '/IMG_20210809_144241.jpg',
};

export const contactCopy = {
  homeTitle: 'How may we assist you...',
  homeSub: 'Contact the Experts – Let us craft your dreams to existence',
  pageTitle: 'Contact Us',
  pageSub:
    'Whether you have inquiries, project proposals, or feedback, we welcome your engagement as a valued partner in achieving project success.',
  pageImage: '/Porto-October/IMG_0053.JPG',
  formTitle: 'Send Us A Message',
};
