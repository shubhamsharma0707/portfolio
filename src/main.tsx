import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const LaptopDive = lazy(() => import('./laptop/LaptopDive'));
const Portfolio = lazy(() => import('./portfolio/Portfolio'));
const Experience = lazy(() => import('./Experience'));

const path = window.location.pathname.replace(/\/$/, '');
const isPortfolio = path === '/portfolio';
const isExperience = path === '/experience';
const fallbackBg = isPortfolio ? '#141415' : isExperience ? '#070707' : '#141415';

createRoot(document.getElementById('root')!).render(
  <Suspense fallback={<div style={{ minHeight: '100vh', background: fallbackBg }} />}>
    {isPortfolio ? <Portfolio /> : isExperience ? <Experience /> : <LaptopDive />}
  </Suspense>,
);
