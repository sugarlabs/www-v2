/** Colour theme per slide (kept from the original banner design). */
export type BannerVariant = 'primary' | 'success' | 'warning' | 'sale' | 'info';
export type BannerIconName = 'donate' | 'shop' | 'story' | 'info';

export interface BannerConfig {
  title: string;
  description?: string;
  buttonText: string;
  /** Internal paths start with "/"; anything else opens in a new tab. */
  buttonLink: string;
  variant?: BannerVariant;
  icon?: BannerIconName;
}

export interface IconProps {
  name: BannerIconName;
}

export const bannerConfigs: Record<string, BannerConfig> = {
  donation: {
    variant: 'primary',
    title: 'Help us reach our next fundraising milestone.',
    description:
      'Through every.org, we accept donations via credit card, ACH, PayPal, crypto, stocks, DAF, and Venmo.',
    buttonText: 'Donate Now',
    buttonLink: '/donate',
    icon: 'donate',
  },

  sale: {
    variant: 'info',
    title: 'Have you seen our merchandise?',
    description:
      'Check out t-shirts, hoodies, and bootable USB sticks, all with the official Sugar Labs logo.',
    buttonText: 'Shop Now',
    buttonLink: '/products',
    icon: 'shop',
  },

  limitedOffer: {
    variant: 'info',
    title: 'Interested in joining the community?',
    description:
      'Learn more about the first steps to volunteering for Sugar Labs.',
    buttonText: 'Learn more',
    buttonLink: '/volunteer',
  },

  announcement: {
    variant: 'info',
    title: 'This is our new website!',
    description:
      "We've launched our new website. If you found something missing, please let us know in a GitHub issue.",
    buttonText: 'Report an issue',
    buttonLink: 'https://github.com/sugarlabs/www-v2',
  },

  successStory: {
    variant: 'success',
    title:
      'Learn more about Sugar Labs through a Sugar Story, told by members of our community.',
    description:
      '"Sugar Stories" are stories told by members of the Sugar Labs community.',
    buttonText: 'Read Story',
    buttonLink: '/news/sugar-stories',
    icon: 'story',
  },

  feedback: {
    variant: 'info',
    title: 'We value your feedback',
    description: 'Take our short survey and help us improve your experience.',
    buttonText: 'Give Feedback',
    buttonLink: '/contact-us',
  },
};
