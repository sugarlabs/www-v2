import Image from '/assets/Images/DonatePic.webp';
import Arrow from '/assets/Icons/arrow.svg';
import PdfIcon from '/assets/Icons/pdf-icon.svg';

interface donationData {
  heading: string;
  subHeading: string;
  paragraph: string;
  url: string;
  urlMonth: string;
  buttonText: string;
}

export const Img = [Image, Arrow, PdfIcon];

export const donationData: donationData = {
  heading: 'Support and Empower Those in Need',
  paragraph:
    "Support Sugar Labs and make a difference in children's education. Sugar Labs has brought educational software and authentic problem-solving to millions in the US and across the globe.",
  subHeading: 'Donate to Sugar Labs to make a positive impact',
  url: 'https://www.every.org/sugar-labs?suggestedAmounts=17,37,57&frequency=ONCE#donate',
  urlMonth:
    'https://www.every.org/sugar-labs?suggestedAmounts=17,37,57&frequency=MONTHLY#donate',
  buttonText: 'Donate now',
};

export interface ImpactStat {
  value: string;
  title: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  imageFit?: 'cover' | 'contain';
}

export const MISSION_IMAGES = {
  classroom: {
    src: '/assets/Images/student3.webp',
    alt: 'Young student smiling while using a laptop in a classroom',
    width: 1919,
    height: 1078,
  },
  mentorship: {
    src: '/assets/Images/teach.webp',
    alt: 'Mentor guiding students working on Sugar Labs XO laptops in a classroom',
    width: 2048,
    height: 1536,
  },
} as const;

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '380+',
    title: 'Educational Tools',
    description:
      "We've created over three-hundred tools for learning that are used around the globe, helping students develop critical thinking and technical skills.",
    details:
      'From Music Blocks and Turtle Blocks to the Sugarizer web and desktop suite, our free, open-source activities turn screen time into hands-on exploration across math, coding, music, and science.',
    image: '/assets/TryNowImages/sugarizerMockup.webp',
    imageAlt:
      'Sugarizer learning platform displayed on laptop and mobile screens',
    width: 1922,
    height: 949,
    imageFit: 'contain',
  },
  {
    value: '1000s',
    title: 'Mentorship Hours',
    description:
      "We've mentored students for thousands of hours, guiding young developers at critical points in their development and helping them become leaders.",
    details:
      'Through programs like Google Summer of Code, Code for GovTech, and community reviews, volunteer maintainers mentor youth and first-time contributors one-on-one as they ship real software.',
    image: '/assets/Images/learn.webp',
    imageAlt: 'Mentor smiling alongside a young learner exploring on a laptop',
    width: 1600,
    height: 1600,
    imageFit: 'cover',
  },
  {
    value: 'Global',
    title: 'Educational Impact',
    description:
      "We've assisted schools in bringing project-based learning activities into their classrooms, empowering youth with technology skills worldwide.",
    details:
      'Our community collaborates across continents—from GNOME.Asia and local workshops to classrooms worldwide—ensuring learners everywhere can study, modify, and share educational software.',
    image: '/assets/Images/gnome-asia.jpg',
    imageAlt:
      'Open-source community members and contributors gathered at GNOME.Asia Summit',
    width: 1600,
    height: 1066,
    imageFit: 'cover',
  },
];

export const FINANCIAL_FILINGS = [
  {
    year: '2025',
    link: '/assets/990s/2025-Form-990EZ-client-copy.pdf',
  },
  {
    year: '2024',
    link: '/assets/990s/2024-Form-990EZ.pdf',
  },
  {
    year: '2023',
    link: '/assets/tax-filings/2023-Form-990EZ.pdf',
  },
  {
    year: '2022',
    link: '/assets/tax-filings/2022-Form-990EZ.pdf',
  },
  {
    year: '2021',
    link: '/assets/tax-filings/2021-Form-990EZ.pdf',
  },
  {
    year: '2020',
    link: '/assets/tax-filings/2020-Form-990EZ.pdf',
  },
  {
    year: '2019',
    link: '/assets/tax-filings/2019-Form-990EZ.pdf',
  },
];
