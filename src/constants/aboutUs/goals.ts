export interface Goal {
  title: string;
  description: string;
  category?: string;
}

export interface SectionContentType {
  title: {
    main: string;
    highlight: string;
  };
  introduction: string;
}

export const goals: Goal[] = [
  {
    title: 'Power users, involved in feedback',
    description:
      'Reach one hundred "power" users, regularly providing their feedback to the development community, by the end of 2025',
    category: 'Community',
  },
  {
    title: 'Leadership in education',
    description:
      'Take fifteen actions (e.g. conferences, articles, events-led) in 2025 that help us establish ourselves as leaders in education technology.',
    category: 'Education',
  },
  {
    title: 'New Sugar Stories',
    description: 'Publish five new Sugar Stories from the community in 2025.',
    category: 'Content',
  },
  {
    title: 'Establish 150k in annual revenue',
    description:
      'In order to magnify our impact, we aim to establish 150k in annual revenue by the end of 2025. These funds will help us establish our operations, starting by hiring one full-time staff and three part time workers to serve our stakeholders.',
    category: 'Sustainability',
  },
  {
    title: '200 volunteers',
    description:
      'In order to best serve our community, our goal is to have twenty active mentors, and 180 active volunteers.',
    category: 'Community',
  },
  {
    title: '1,000 people on Matrix',
    description:
      'Our main mode of communication is on Matrix chat. Our goal in 2025 is to have 1,000 users on our chat, discussing ideas, designs, and development for our community-led suite of learning tools.',
    category: 'Communication',
  },
];

// Section text content
export const sectionContent: SectionContentType = {
  title: {
    main: 'Our ',
    highlight: 'Goals',
  },
  introduction:
    'At Sugar Labs, we strive to create a vibrant ecosystem where technology empowers education. Our strategic goals focus on expanding our impact while maintaining our core values.',
};
