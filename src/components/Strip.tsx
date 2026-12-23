import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { StationId } from '../state/stations';

export type StripStation = StationId | 'opening' | 'arrival';

type StripContextValue = {
  station: StripStation;
  activate: (station: StripStation) => void;
  element: HTMLDivElement;
};

const StripContext = createContext<StripContextValue | null>(null);

export function useStripStation() {
  const context = useContext(StripContext);
  if (!context) throw new Error('StripProvider is required');
  return context.station;
}

export function StripProvider({ children }: { children: ReactNode }) {
  const [station, setStation] = useState<StripStation>('opening');
  const [element] = useState(() => {
    const strip = document.createElement('div');
    strip.className = 'strip';
    strip.id = 'message-strip';
    return strip;
  });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-strip-station]'));
    let observer: IntersectionObserver | undefined;
    function observe() {
      observer?.disconnect();
      const margin = Math.floor(window.innerHeight * 0.45);
      observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting);
        if (!visible.length) return;
        const middle = window.innerHeight / 2;
        const closest = visible.sort((a, b) => {
          const distance = (entry: IntersectionObserverEntry) =>
            Math.abs((entry.boundingClientRect.top + entry.boundingClientRect.bottom) / 2 - middle);
          return distance(a) - distance(b);
        })[0];
        setStation(closest.target.getAttribute('data-strip-station') as StripStation);
      }, { rootMargin: `-${margin}px 0px -${margin}px 0px`, threshold: 0 });
      sections.forEach(section => observer?.observe(section));
    }
    observe();
    window.addEventListener('resize', observe);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function stopMotion() {
      if (motion.matches) element.getAnimations().forEach(animation => animation.cancel());
    }
    motion.addEventListener('change', stopMotion);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observe);
      motion.removeEventListener('change', stopMotion);
    };
  }, [element]);

  return <StripContext.Provider value={{ station, activate: setStation, element }}>{children}</StripContext.Provider>;
}

export function Strip({ station, text, children, active = true, compact = false, editable = false }: {
  station: StripStation;
  text: string;
  children: ReactNode;
  active?: boolean;
  compact?: boolean;
  editable?: boolean;
}) {
  const context = useContext(StripContext);
  if (!context) throw new Error('StripProvider is required');
  const slot = useRef<HTMLDivElement>(null);
  const focusRequested = useRef(false);
  const selected = context.station === station && active;
  const element = context.element;

  useLayoutEffect(() => {
    if (!selected || !slot.current) return;
    const animations = element.getAnimations();
    const from = element.isConnected
      ? (animations.length ? element : element.parentElement ?? element).getBoundingClientRect()
      : null;
    animations.forEach(animation => animation.cancel());
    slot.current.appendChild(element);
    const to = element.getBoundingClientRect();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (from && to.width && to.height && !reduced) {
      const x = from.left - to.left;
      const visibleTop = from.bottom < 0
        ? Math.min(104, window.innerHeight / 4)
        : from.top > window.innerHeight
          ? window.innerHeight - Math.min(to.height, window.innerHeight / 2)
          : from.top;
      const y = visibleTop - to.top;
      if (Math.abs(x) + Math.abs(y) > 1) {
        element.animate([
          { transform: `translate3d(${x}px, ${y}px, 0) perspective(1200px) rotateX(12deg) scale(${from.width / to.width}, ${from.height / to.height})` },
          { transform: 'translate3d(0, 0, 0) perspective(1200px) rotateX(0deg) scale(1, 1)' },
        ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }
    if (focusRequested.current) {
      element.querySelector('textarea')?.focus({ preventScroll: true });
      focusRequested.current = false;
    }
  }, [selected, element]);

  return <div ref={slot} className={'strip-slot' + (compact ? ' compact' : '')}
    data-text={text || ' '}
    tabIndex={editable && !selected ? 0 : undefined}
    role={editable && !selected ? 'button' : undefined}
    aria-label={editable && !selected ? (station === 'opening' ? 'Edit your message' : 'Edit current message') : undefined}
    onKeyDown={event => {
      if (editable && !selected && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        focusRequested.current = true;
        context.activate(station);
      }
    }}
    onFocus={event => {
      if (editable && !selected && event.target === event.currentTarget) {
        focusRequested.current = true;
        context.activate(station);
      }
    }}>
    {selected && createPortal(children, element)}
  </div>;
}
