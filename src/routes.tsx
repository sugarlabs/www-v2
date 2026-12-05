import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout';
import { redirectRoutes } from '@/redirects';
import MainPage from '@/pages/MainPage';

/** Lazily load a page module so each route ships in its own chunk. */
const page =
  (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

const pages: RouteObject[] = [
  { path: '/', element: <MainPage /> },
  { path: '/about-us', lazy: page(() => import('@/pages/About/AboutUs')) },
  { path: '/leadership', lazy: page(() => import('@/pages/About/Leadership')) },
  { path: '/contact-us', lazy: page(() => import('@/pages/About/ContactUs')) },
  { path: '/faqs', lazy: page(() => import('@/pages/About/FAQs')) },
  // One route for /news and /news/:category, so moving between them (the
  // search box writes /news/all?q=...) keeps the page mounted and focused.
  {
    path: '/news/:category?',
    lazy: page(() => import('@/pages/News/NewsPage')),
  },
  {
    path: '/news/:category/:slug',
    lazy: page(() => import('@/pages/News/NewsDetailPage')),
  },
  {
    path: '/authors/:slug',
    lazy: page(() => import('@/pages/News/AuthorPage')),
  },
  { path: '/authors', lazy: page(() => import('@/pages/News/AuthorsPage')) },
  { path: '/tags/:tag', lazy: page(() => import('@/pages/News/TagPage')) },
  { path: '/more', lazy: page(() => import('@/pages/More')) },
  { path: '/more/:slug', lazy: page(() => import('@/pages/More')) },
  { path: '/try-sugar', lazy: page(() => import('@/pages/TrySugar')) },
  {
    path: '/join-development',
    lazy: page(() => import('@/pages/JoinDevelopment')),
  },
  { path: '/volunteer', lazy: page(() => import('@/pages/Volunteer')) },
  { path: '/donate', lazy: page(() => import('@/pages/Donate')) },
  { path: '/products', lazy: page(() => import('@/pages/Products')) },
  {
    path: '/turtleblocks',
    lazy: page(() => import('@/pages/TryNow/TurtleBlocks')),
  },
  { path: '/sugarizer', lazy: page(() => import('@/pages/TryNow/Sugarizer')) },
  {
    path: '/bootablesoas',
    lazy: page(() => import('@/pages/TryNow/BootableSoas')),
  },
  { path: '/trisquel', lazy: page(() => import('@/pages/TryNow/Trisquel')) },
  { path: '/raspberry', lazy: page(() => import('@/pages/TryNow/Raspberry')) },
  {
    path: '/musicblocks',
    lazy: page(() => import('@/pages/TryNow/MusicBlocks')),
  },
  { path: '/flathub', lazy: page(() => import('@/pages/TryNow/FlatHub')) },
  { path: '/contact-us/:matrix', lazy: page(() => import('@/pages/Matrix')) },
  { path: '/profiles', lazy: page(() => import('@/pages/Contributors')) },
  { path: '*', lazy: page(() => import('@/pages/NotFoundPage')) },
];

const router = createBrowserRouter([
  {
    Component: RootLayout,
    // Pages are lazy chunks; render nothing for the moment they take to load.
    HydrateFallback: () => null,
    children: [...redirectRoutes, ...pages],
  },
]);

export default router;
