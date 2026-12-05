import { Link } from 'react-router-dom';
import GithubIcon from '/assets/social/github.svg';
import {
  socialLinks,
  resourceLinks,
  developmentLinks,
  quickLinks,
} from '@/constants/Footer';

const Footer = () => {
  return (
    <footer className="relative bg-gray-900 text-gray-300 py-10 sm:py-16 px-4 sm:px-6 dark:bg-gray-950">
      {/* Thin brand line along the top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500"
      />
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div
          data-reveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 mb-8 sm:mb-12"
        >
          {/* Resources Section */}
          <div className="lg:col-span-3">
            <h2 className="mb-5 text-lg font-bold text-white sm:mb-6 sm:text-xl after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-blue-500">
              Resources
            </h2>
            <ul className="sm:space-y-1">
              {resourceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={`${link.to}`}
                    className="link-underline inline-block py-1 hover:text-white"
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Development Section */}
          <div className="lg:col-span-3">
            <h2 className="mb-5 text-lg font-bold text-white sm:mb-6 sm:text-xl after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-purple-500">
              Development
            </h2>
            <ul className="sm:space-y-1">
              {developmentLinks.map((link) => (
                <li key={link.to || link.href}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-block py-1 hover:text-white"
                    >
                      {link.text}
                    </a>
                  ) : (
                    <Link
                      to={`${link.to}`}
                      className="link-underline inline-block py-1 hover:text-white"
                    >
                      {link.text}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Contribute Section */}
          <div className="sm:col-span-2 lg:col-span-6">
            <h2 className="mb-5 text-lg font-bold text-white sm:mb-6 sm:text-xl after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-pink-500">
              Connect With Us
            </h2>

            {/* Social Links */}
            <div className="mb-6 grid w-fit grid-cols-4 gap-3 sm:mb-8 sm:grid-cols-8">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${social.name} page`}
                  title={social.name}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12
                      rounded-lg bg-white/5 ring-1 ring-white/10 transition-colors duration-150 hover:bg-white/10 hover:ring-white/25"
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="w-5 h-5 brightness-0 invert opacity-90"
                  />
                </a>
              ))}
            </div>

            {/* Contribute Link */}
            <a
              href="https://github.com/sugarlabs/www-v2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-white/5 ring-1 ring-white/10
                  transition-colors duration-150 hover:bg-white/10 hover:ring-white/25 mb-6 sm:mb-8 text-sm sm:text-base"
            >
              <img
                src={GithubIcon}
                alt=""
                width={18}
                height={18}
                loading="lazy"
                decoding="async"
                className="brightness-0 invert"
              />
              <span className="text-white">Contribute to this website</span>
            </a>

            {/* Organization Info */}
            <div className="rounded-lg border border-white/10 bg-white/3 p-4 sm:p-6">
              <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                Sugar Labs is a registered USA 501(c)(3) tax-exempt,
                not-for-profit organization, supported by our generous
                contributors and sponsors.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 py-6 sm:py-8 border-t border-gray-800">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={`${link.to}`}
              className="link-underline justify-self-start py-1 hover:text-white text-xs sm:text-sm"
            >
              {link.text}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-xs sm:text-sm text-gray-500 pt-4 sm:pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p>Copyright © {new Date().getFullYear()} Sugar Labs (R)</p>
          <p className="text-center sm:text-right">
            Available under the{' '}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-150 underline decoration-dotted"
            >
              Creative Commons Attribution-ShareAlike 4.0 International License
              (CC BY-SA)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
