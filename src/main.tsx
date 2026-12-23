import { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const Portfolio = lazy(() => import('./portfolio/Portfolio'));
const LaptopDive = lazy(() => import('./laptop/LaptopDive'));
const Experience = lazy(() => import('./Experience'));

function App() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/$/, ''));
  const [portfolioTransition, setPortfolioTransition] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setPortfolioTransition(false);
      setPath(window.location.pathname.replace(/\/$/, ''));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function openPortfolio() {
    if (window.location.pathname !== '/portfolio') window.history.pushState({}, '', '/portfolio');
    setPortfolioTransition(true);
    setPath('/portfolio');
  }

  const isExperience = path === '/experience';
  const isStudio = path === '' || path === '/studio';
  const fallbackBg = isExperience ? '#070707' : isStudio ? '#151516' : '#141415';

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: fallbackBg }} />}>
      {isExperience ? <Experience /> : isStudio ? <LaptopDive onPortfolioOpen={openPortfolio} /> : <Portfolio transitionIn={portfolioTransition} />}
    </Suspense>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
