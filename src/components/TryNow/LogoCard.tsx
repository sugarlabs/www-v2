import type { LogoCard } from './LogoCards';

const LogoCard = ({ logo, title, onClick, selected }: LogoCard) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`group w-full bg-white dark:bg-gray-800 shadow-sm rounded-md p-6 flex flex-col items-center text-center border-2 transition-colors duration-150 ${selected ? 'border-blue-600 dark:border-blue-300' : 'border-blue-200 hover:border-brand-300 focus-visible:border-brand-300 dark:border-blue-500/30 dark:hover:border-brand-400'}`}
  >
    <div className="w-24 h-24 bg-yellow-300 flex items-center justify-center rounded-md">
      <img src={logo} alt="" className="w-12 h-12" />
    </div>

    <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-4 transition-colors duration-150 group-hover:text-brand-700 group-focus-visible:text-brand-700 dark:group-hover:text-brand-300 dark:group-focus-visible:text-brand-300">
      {title}
    </h3>
  </button>
);

export default LogoCard;
