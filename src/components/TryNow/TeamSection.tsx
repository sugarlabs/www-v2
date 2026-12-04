import React from 'react';

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
  bgColor: string;
}

const TeamSection: React.FC<{ members: TeamMember[] }> = ({ members }) => (
  <section className="w-[90%] mx-auto text-center py-12">
    {/* Title */}
    <div data-reveal>
      <h2 className="text-4xl md:text-5xl font-[Caveat] font-bold dark:text-white">
        Music Blocks Offline Edition
      </h2>

      <p className="text-3xl md:text-4xl font-[Caveat] font-bold mt-2 dark:text-white">
        and <br /> Curriculum Development Team
      </p>
    </div>

    {/* Grid Layout for Members */}
    <div
      data-reveal
      className="grid md:grid-cols-2 gap-6 md:gap-10 mt-12 bg-gray-100 dark:bg-gray-800 p-4 md:p-10 rounded-md"
    >
      {members.map((member) => (
        <div
          key={member.name}
          className="flex flex-col lg:flex-row items-center bg-white dark:bg-gray-700 shadow-sm rounded-md p-6"
        >
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="w-32 h-32 shrink-0 rounded-full object-cover border-4 border-gray-300 dark:border-gray-500"
          />

          <div className="lg:ml-6 text-left mt-4 lg:mt-0">
            <h3
              className="text-lg font-bold px-3 py-1 rounded inline-block text-gray-900"
              style={{ backgroundColor: member.bgColor }}
            >
              {member.name}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mt-2">
              {member.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TeamSection;
