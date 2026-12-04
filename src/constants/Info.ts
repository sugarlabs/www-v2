import teachImage from '/assets/Images/teach.webp';
import teach1Image from '/assets/Images/teach1.webp';
import discussImage from '/assets/Images/discuss.webp';
import teach2Image from '/assets/Images/teach2.webp';
import learnImage from '/assets/Images/learn.webp';

export interface ImageConfig {
  src: string;
  alt: string;
  /** Intrinsic size, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
  caption?: string;
}

interface HeroContent {
  title: string;
  description: string;
}

export const heroContent: HeroContent = {
  title: 'SUGAR LABS',
  description: `Whether you're a young learner, teacher, or a budding developer,
  we believe Sugar Labs has something for you. Read on to learn more
  about our award-winning Sugar Learning Platform and how to join our
  diverse community of teachers and learners.`,
};

export const images: Record<string, ImageConfig> = {
  main: {
    src: teachImage,
    alt: 'Sugar Labs Learning Environment',
    width: 2048,
    height: 1536,
  },
  bottom1: {
    src: teach2Image,
    alt: 'Sugar Labs Collaboration',
    caption: 'Collaborative Learning Environment',
    width: 6000,
    height: 3816,
  },
  bottom2: {
    src: teach1Image,
    alt: 'Sugar Labs Teaching',
    caption: 'Interactive Teaching Tools',
    width: 2048,
    height: 1365,
  },
  bottom3: {
    src: discussImage,
    alt: 'Sugar Labs Learning',
    caption: 'Global Learning Community',
    width: 3000,
    height: 1987,
  },
};

export const mission = {
  learnImage,
};
