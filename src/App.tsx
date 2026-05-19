import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import Layout from '@/components/layout/Layout';
import { Skeleton } from '@/components/ui/skeleton';

// Lazy load pages for code splitting
const Home = lazy(() => import('@/pages/Home'));
const Gym = lazy(() => import('@/pages/Gym'));
const Aqua = lazy(() => import('@/pages/Aqua'));
const Salon = lazy(() => import('@/pages/Salon'));
const Memberships = lazy(() => import('@/pages/Memberships'));
const Locations = lazy(() => import('@/pages/Locations'));
const BookNow = lazy(() => import('@/pages/BookNow'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-void flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="w-48 h-4 bg-gold/20" />
        <Skeleton className="w-32 h-3 bg-ivory/10" />
      </div>
    </div>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<PageLoader />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="/gym"
            element={
              <Suspense fallback={<PageLoader />}>
                <Gym />
              </Suspense>
            }
          />
          <Route
            path="/aqua"
            element={
              <Suspense fallback={<PageLoader />}>
                <Aqua />
              </Suspense>
            }
          />
          <Route
            path="/salon"
            element={
              <Suspense fallback={<PageLoader />}>
                <Salon />
              </Suspense>
            }
          />
          <Route
            path="/memberships"
            element={
              <Suspense fallback={<PageLoader />}>
                <Memberships />
              </Suspense>
            }
          />
          <Route
            path="/locations"
            element={
              <Suspense fallback={<PageLoader />}>
                <Locations />
              </Suspense>
            }
          />
          <Route
            path="/book"
            element={
              <Suspense fallback={<PageLoader />}>
                <BookNow />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </I18nextProvider>
  );
}

export default App;
