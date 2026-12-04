import { Suspense, lazy, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { LazyMotion, MotionConfig } from 'framer-motion';
import router from '@/routes';
import ScrollToTop from '@/components/ScrollToTop';

// Animation features load after first render; only the tiny `m` components
// ship in the entry bundle.
const loadMotionFeatures = () =>
  import('@/lib/motion-features').then((mod) => mod.default);

// Toasts are only used by the share dialog, so keep them off the critical path.
const Toaster = lazy(() =>
  import('react-hot-toast').then((mod) => ({ default: mod.Toaster })),
);

const App = () => {
  // public/404.html stores the requested path and bounces to "/" (GitHub
  // Pages has no SPA fallback). Restore it here.
  useEffect(() => {
    const redirectPath = sessionStorage.getItem('gh_redirect');
    if (redirectPath) {
      sessionStorage.removeItem('gh_redirect');
      router.navigate(redirectPath, { replace: true });
    }
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col bg-white dark:bg-gray-900">
          <Suspense fallback={null}>
            <Toaster position="top-right" />
          </Suspense>
          <ScrollToTop />
          <RouterProvider router={router} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
