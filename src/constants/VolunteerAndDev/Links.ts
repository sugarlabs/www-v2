export interface DeveloperLink {
  name: string;
  description: string;
  /** External URL, or an internal route starting with "/". */
  url: string;
  icon: string;
}

export const developerLinks: DeveloperLink[] = [
  {
    name: 'Chat with us on Matrix',
    description: 'Ask questions and meet the community in real time.',
    url: 'https://matrix.to/#/#sugar:matrix.org',
    icon: '/assets/LinksLogos/matrix.svg',
  },
  {
    name: 'Developer Guide',
    description: 'Set up your environment and make your first contribution.',
    url: 'https://github.com/sugarlabs/sugar-docs/blob/master/README.md/',
    icon: '/assets/LinksLogos/github.svg',
  },
  {
    name: 'Mailing lists',
    description: 'Old-school, but still active and useful.',
    url: 'https://lists.sugarlabs.org/',
    icon: '/assets/LinksLogos/mailingList.svg',
  },
  {
    name: 'Contribute to Translations',
    description: 'Help bring Sugar to learners in their own language.',
    url: 'https://translate.sugarlabs.org/',
    icon: '/assets/LinksLogos/translation.svg',
  },
  {
    name: 'Related Projects',
    description: 'Activities, tools and projects across the Sugar ecosystem.',
    url: 'https://github.com/sugarlabs/sugar-docs/blob/master/README.md',
    icon: '/assets/LinksLogos/projects.svg',
  },
  {
    name: 'Who are the developers of Sugar Labs?',
    description: 'Browse our repositories and the people behind them.',
    url: '/profiles',
    icon: '/assets/LinksLogos/developer.svg',
  },
  {
    name: 'Code of Conduct',
    description: 'How we work together and keep the community welcoming.',
    url: 'https://github.com/sugarlabs/sugar-docs/blob/master/src/CODE_OF_CONDUCT.md',
    icon: '/assets/LinksLogos/conduct.svg',
  },
];
