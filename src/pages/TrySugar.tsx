import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Try from '@/components/Try';

const TrySugar = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="page-fade flex-grow bg-white dark:bg-gray-900 px-4 py-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex min-h-11 items-center px-4 text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-150 rounded"
          >
            <ArrowLeft className="h-5 w-5 mr-2" aria-hidden="true" />
            Back
          </button>

          <Try headingLevel="h1" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrySugar;
