import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const Portfolio = lazy(() => import('./portfolio/Portfolio'));
const LaptopDive = lazy(() => import('./laptop/LaptopDive'));
const Experience = lazy(() => import('./Experience'));

const path = window.location.pathname.replace(/\/$/, '');
const isExperience = path === '/experience';
const isStudio = path === '' || path === '/studio';
const fallbackBg = isExperience ? '#070707' : isStudio ? '#151516' : '#141415';

createRoot(document.getElementById('root')!).render(
  <Suspense fallback={<div style={{ minHeight: '100vh', background: fallbackBg }} />}>
    {isExperience ? <Experience /> : isStudio ? <LaptopDive /> : <Portfolio />}
  </Suspense>,
);
