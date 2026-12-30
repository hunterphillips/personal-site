export interface Role {
  title: string;
  company: string;
  companyUrl?: string;
  dates: string;
  tagline: string;
  // One short line under the tagline, for an award or similar.
  note?: string;
  bullets: string[];
  art?: {
    src: string;
    alt: string;
    side: 'left' | 'right';
  };
}

export const experience: Role[] = [
  {
    title: 'AI Architect',
    company: 'NowGentic',
    companyUrl: 'https://nowgentic.com/',
    dates: '2026',
    tagline: 'First engineering hire, AI-native delivery and tooling',
    bullets: [],
  },
  {
    title: 'Delivery Lead & Technical Architect',
    company: 'IntegrityPro Consulting',
    companyUrl: 'https://integritypro.com/',
    dates: '2022',
    tagline:
      "Redesigned the USDA's federal student scholarship application process around a guided form UX, increasing submissions 2.7x and reducing staff workload by 70%",
    bullets: [
      // 'Designed an agent framework to generate application files directly from user stories via elicitation, instance analysis, and spec-driven development',
    ],
  },
  {
    title: 'Lead Developer',
    company: 'GovCIO',
    companyUrl: 'https://govcio.com/',
    dates: '2021',
    tagline:
      'Built JEDI - an ETL integration used to synchronize millions of records in ServiceNow to external reporting software',
    note: "Co-developed an arrest reporting tool awarded the DHS Secretary's Award for Innovation",
    art: {
      src: '/assets/jedi.png',
      alt: 'ETL data pipeline illustration',
      side: 'left',
    },
    bullets: [],
  },
  {
    title: 'Senior Technical Consultant',
    company: 'Finite Partners',
    companyUrl: 'https://finite-partners.com/',
    dates: '2019',
    tagline:
      'Promoted to lead our largest defense contract, enabling systems engineers to configure and provision satellite communications equipment',
    art: {
      src: '/assets/satellite-art.png',
      alt: 'Satellite communications illustration',
      side: 'right',
    },
    bullets: [],
  },
  {
    title: 'Solutions Engineer',
    company: 'Brookdale Senior Living',
    companyUrl: 'https://www.brookdale.com/',
    dates: '2018',
    tagline:
      'Redesigned an employee service portal, generating 2000 additional self-service requests per month',
    bullets: [],
  },
  {
    title: 'Software Engineer (Contract)',
    company: 'Neurotargeting',
    dates: '2018',
    tagline:
      'Built an interface for physicians to monitor neural implant configurations',
    art: {
      src: '/assets/neurotargeting.png',
      alt: 'Neural implant illustration',
      side: 'left',
    },
    bullets: [],
  },
  {
    title: 'Coding Tutor',
    company: 'Wyzant',
    dates: '2017',
    tagline:
      'Taught JavaScript and programming fundamentals to students and early-career professionals',
    art: {
      src: '/assets/tutor.png',
      alt: 'Coding tutor illustration',
      side: 'right',
    },
    bullets: [],
  },
  {
    title: 'Lead Software Analyst',
    company: 'Digital Dream Forge QA',
    companyUrl: 'https://www.digitaldreamforge.com/',
    dates: '2017',
    tagline: 'Team lead for QA testing on iOS and Android',
    bullets: [],
  },
];
