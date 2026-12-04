import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { donationData } from '@/constants/Donation';
import { volunteerImages } from '@/constants/Volunteer';

const Donation: React.FC = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-900 text-black dark:text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center lg:gap-12">
        {/* Left Side - Text Content */}
        <div data-reveal className="lg:w-1/2 text-center lg:text-left">
          <p className="italic text-gray-600 dark:text-gray-400 text-lg md:text-xl">
            Donate to Sugar Labs to make a{' '}
            <span className="font-bold">Positive</span> Impact
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 leading-tight">
            <span className="text-red-500">Support</span> and Empower <br />{' '}
            Learners Everywhere
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mt-4">
            Support Sugar Labs and make a difference in children's education.
            Sugar Labs has brought educational software and authentic problem
            solving to millions in the US and across the globe.
          </p>

          {/* Donate Now Button */}
          <a
            href={donationData.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center px-6 py-3 bg-[#fbd04d] text-black text-lg sm:text-xl font-bold rounded shadow-sm hover:bg-yellow-500 transition-colors duration-150 uppercase"
          >
            Donate Now
          </a>
        </div>

        {/* Right Side - Image */}
        <img
          data-reveal
          style={{ '--i': 1 } as React.CSSProperties}
          src="/assets/Images/DonateToSugarLabs.webp"
          alt="Children with laptops and Donate to Sugarlabs"
          width={771}
          height={678}
          loading="lazy"
          decoding="async"
          className="mt-8 lg:mt-0 w-full max-w-[400px] lg:max-w-[500px] object-contain"
        />
      </div>

      {/* Newsletter and Volunteer Section*/}
      <div data-reveal className="max-w-7xl mx-auto w-full mt-12 text-center">
        <div className="flex justify-center items-center">
          <Link
            to="/volunteer"
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 min-h-11 flex items-center shadow-sm transition-colors duration-150 hover:border-gray-400 dark:hover:border-gray-500"
          >
            {volunteerImages.map((volunteer) => (
              <img
                key={volunteer.id}
                alt={volunteer.alt}
                src={volunteer.src}
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 -ml-2 first:ml-0 object-cover"
              />
            ))}
            <span className="ml-4 text-sm text-gray-800 dark:text-gray-300">
              Join the volunteer
            </span>
            <span className="ml-2 bg-blue-500 text-white text-xs font-semibold rounded px-2 py-1">
              +1000
            </span>
          </Link>
        </div>

        {/* Newsletter Subscription Section */}
        <div className="mt-16">
          <p className="mb-4 inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold tracking-widest text-white uppercase">
            Our newsletter
          </p>
          <label
            htmlFor="newsletter-email"
            className="block text-lg text-gray-800 dark:text-gray-300"
          >
            Join us to empower young learners across the globe. The simplest way
            to get involved is to join our newsletter.
          </label>

          <div className="mt-4 flex justify-center items-center">
            <form
              action="https://buttondown.com/api/emails/embed-subscribe/sugarlabs"
              method="post"
              onSubmit={() => setTimeout(() => setEmail(''), 500)}
              className="flex w-full max-w-md"
            >
              <input
                id="newsletter-email"
                className="flex-1 min-w-0 min-h-11 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-l bg-white dark:bg-gray-800 text-black dark:text-white"
                placeholder="Enter your email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input value="1" type="hidden" name="embed" />
              <button
                className="shrink-0 min-h-11 px-3 sm:px-6 py-2 text-sm sm:text-base bg-red-500 text-white font-bold rounded-r hover:bg-red-600 cursor-pointer transition-colors duration-150"
                type="submit"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donation;
