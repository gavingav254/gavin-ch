import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { Home } from '@/pages/Home';

const ProjectDetail = lazy(() =>
  import('@/pages/ProjectDetail').then((module) => ({ default: module.ProjectDetail })),
);
const ArticleDetail = lazy(() =>
  import('@/pages/ArticleDetail').then((module) => ({ default: module.ArticleDetail })),
);
const NotFound = lazy(() => import('@/pages/NotFound').then((module) => ({ default: module.NotFound })));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <p className="tech-label">Loading</p>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route
          path="work/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProjectDetail />
            </Suspense>
          }
        />
        <Route
          path="writing/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ArticleDetail />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
