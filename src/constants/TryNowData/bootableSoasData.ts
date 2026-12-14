export const bootableSoasData = {
  title: 'Boot SOAS',
  subtitle: 'Sugar On A Stick',
  quote:
    '“Through Sugar, we strive to provide every child with the opportunity to learn learning within a context that will allow them both to engage in an on-going critical dialog with others and to develop independent means towards their personal goals.” — Walter Bender',
  description:
    'Learn how to boot Sugar Labs OS on your computer. Follow our step-by-step guide to get started easily.',
  images: [{ src: '/assets/TryNowImages/step7.webp', alt: 'Boot SOAS step 7' }],
};

export interface StepData {
  step: number;
  title: string;
  description: string;
  image: string;
  links?: { text: string; url: string }[];
  // Optional shell commands or CLI steps related to this step
  commands?: string;
}

// Group of steps with an optional identifier and heading
export interface steps {
  heading: string;
  StepData: StepData[];
  // Optional identifier used by some pages to match logo cards
  is?: string;
}

export const SugarSteps: steps[] = [
  {
    heading: 'Steps to boot Sugar on Windows',
    StepData: [
      {
        step: 1,
        title: 'Sugar On a Stick',
        description:
          'To boot Sugar Labs OS on your computer, you will need a bootable Sugar on Stick setup already. To see how to set it up, visit the wiki.',
        links: [
          {
            text: 'wiki',
            url: 'https://wiki.sugarlabs.org/go/Sugar_on_a_Stick/Installation',
          },
        ],
        image: '/assets/TryNowImages/step1.webp',
      },
      {
        step: 2,
        title: 'Insert the USB Drive',
        description:
          'Plug the prepared Sugar on a Stick USB drive into an available USB port on your computer.',
        image: '/assets/TryNowImages/step2.webp',
      },
      {
        step: 3,
        title: 'Access Advanced Boot Options',
        description:
          "On Windows systems, access the advanced boot options by holding the 'Shift' key while clicking 'Restart.' This will bring you to the advanced boot menu.",
        image: '/assets/TryNowImages/step3.webp',
      },
      {
        step: 4,
        title: 'Choose to Boot from USB',
        description:
          "In the advanced boot menu, select 'Use a Device' to proceed with booting from the USB drive.",
        image: '/assets/TryNowImages/step4.webp',
      },
      {
        step: 5,
        title: 'Select the USB Drive',
        description:
          'Choose your USB drive from the list of devices to boot into the Sugar OS.',
        image: '/assets/TryNowImages/step5.webp',
      },
      {
        step: 6,
        title: 'Traditional Boot Method (Non-Windows Systems)',
        description:
          "For non-Windows computers:Power on your computer and immediately press the appropriate key (commonly F9, F12, or Esc) repeatedly to access the boot menu or BIOS settings. In the boot menu, select your USB drive, often identified by its brand or model name, and press 'Enter' to boot into Sugar.",
        image: '/assets/TryNowImages/step6.webp',
      },
      {
        step: 7,
        title: 'Enjoy Sugar on a Stick',
        description:
          'After selecting the USB drive, your computer should boot into the Sugar OS interface. If you encounter any issues during the boot process, seek assistance in the Sugar Labs Matrix room. For detailed instructions and additional resources, visit the Sugar Labs Booting SoaS page.',
        image: '/assets/TryNowImages/step7.webp',
        links: [
          {
            text: 'Matrix room',
            url: 'https://matrix.to/#/#sugar:matrix.org',
          },
        ],
      },
    ],
  },
  {
    heading: 'Steps to boot Sugar on macOS (Intel)',
    StepData: [
      {
        step: 1,
        title: 'Sugar On a Stick',
        description:
          'These steps are for Intel Macs. Download the x86_64 image from the Fedora Sugar on a Stick page and prepare a bootable USB drive. On an Apple Silicon Mac, try Sugarizer in your browser.',
        links: [
          {
            text: 'Fedora Sugar on a Stick page',
            url: 'https://fedoraproject.org/spins/soas/download/',
          },
          {
            text: 'try Sugarizer in your browser',
            url: 'https://try.sugarizer.org/',
          },
        ],
        image: '/assets/TryNowImages/step1.webp',
      },
      {
        step: 2,
        title: 'Insert the USB Drive',
        description:
          'Plug the prepared Sugar on a Stick USB drive into an available USB port on your Mac.',
        image: '/assets/TryNowImages/step2.webp',
      },
      {
        step: 3,
        title: 'Access the Boot Menu',
        description:
          'Power on your Mac and immediately press and hold the Option (⌥) key until the boot menu appears.',
        image: '/assets/TryNowImages/mac-step3.webp',
      },
      {
        step: 4,
        title: 'Select the USB Drive',
        description:
          'Choose your USB drive from the list of devices to boot into the Sugar OS.',
        image: '/assets/TryNowImages/mac-step4.webp',
      },
      {
        step: 5,
        title: 'Enjoy Sugar on a Stick',
        description:
          'After selecting the USB drive, your Mac should boot into the Sugar OS interface.',
        image: '/assets/TryNowImages/step7.webp',
      },
    ],
  },
];

export const mockupImage = {
  path: '/assets/TryNowImages/boatsoasMockup.webp',
};

export const logocardsdata = [
  {
    logo: '/assets/TryMoreSvgs/windows.svg',
    title: 'Windows',
  },
  {
    logo: '/assets/TryMoreSvgs/mac.svg',
    title: 'macOS (Intel)',
  },
];
