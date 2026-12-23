import { useEffect, useRef, useState } from 'react';
export { TechBackdrop } from './TechBackdrop';

export function SpaceBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [fallbackScene, setFallbackScene] = useState(0);
  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const element = canvas.current;
    if (!element) return;
    import('./scene').then(({ createSpaceScene }) => {
      if (cancelled) return;
      try {
        dispose = createSpaceScene(element);
        setReady(true);
      } catch {
        setReady(false);
      }
    }).catch(() => setReady(false));
    function lost(event: Event) {
      event.preventDefault();
      setReady(false);
      dispose?.();
      dispose = undefined;
    }
    element.addEventListener('webglcontextlost', lost);
    return () => {
      cancelled = true;
      element.removeEventListener('webglcontextlost', lost);
      dispose?.();
    };
  }, []);
  useEffect(() => {
    if (ready) return;
    let frame = 0;
    function update() {
      frame = 0;
      let current = 0;
      document.querySelectorAll<HTMLElement>('[data-space-scene]').forEach((section, index) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = index;
      });
      setFallbackScene(current);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ready]);
  return <div className={'space-backdrop' + (ready ? ' space-ready' : '')} data-fallback-scene={fallbackScene} aria-hidden="true">
    <div className="space-fallback" />
    <canvas ref={canvas} />
    <div className="space-vignette" />
  </div>;
}
