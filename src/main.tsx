import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const Portfolio = lazy(() => import('./portfolio/Portfolio'));
const Experience = lazy(() => import('./Experience'));

const path = window.location.pathname.replace(/\/$/, '');
const isExperience = path === '/experience';
const fallbackBg = isExperience ? '#070707' : '#141415';

createRoot(document.getElementById('root')!).render(
  <Suspense fallback={<div style={{ minHeight: '100vh', background: fallbackBg }} />}>
    {isExperience ? <Experience /> : <Portfolio />}
  </Suspense>,
);
