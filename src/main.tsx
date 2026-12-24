import { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const LaptopDive = lazy(() => import('./laptop/LaptopDive'));
const Experience = lazy(() => import('./Experience'));

function App() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/$/, ''));
  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname.replace(/\/$/, ''));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (path === '/portfolio') window.location.replace('/shubham-portfolio-hero.html');
  }, [path]);

  function openPortfolio() {
    window.location.assign('/shubham-portfolio-hero.html');
  }

  const isExperience = path === '/experience';
  const isStudio = path === '' || path === '/studio';
  const fallbackBg = isExperience ? '#070707' : isStudio ? '#151516' : '#141415';

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: fallbackBg }} />}>
      {isExperience ? <Experience /> : isStudio ? <LaptopDive onPortfolioOpen={openPortfolio} /> : null}
    </Suspense>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
