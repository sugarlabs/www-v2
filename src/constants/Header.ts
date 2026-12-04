export const navigationData = {
  dropdowns: {
    about: {
      label: 'About',
      items: [
        { label: 'About Us', path: '/about-us' },
        { label: 'Leadership', path: '/leadership' },
        { label: 'Authors', path: '/authors' },
        { label: 'Contact Us', path: '/contact-us' },
        { label: 'FAQs', path: '/faqs' },
      ],
    },
  },

  links: [
    { label: 'News', path: '/news' },
    { label: 'Merchandise', path: '/products' },
    { label: 'Donate', path: '/donate' },
    { label: 'Join Development', path: '/join-development' },
    { label: 'Volunteer', path: '/volunteer' },
  ],
};

/** True when `pathname` is `path` or one of its sub-pages. */
export const isPathActive = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(path + '/');
