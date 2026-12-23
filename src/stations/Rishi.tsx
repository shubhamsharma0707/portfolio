import { useLayoutEffect, useRef } from 'react';
import { Strip } from '../components/Strip';
import { useStationInput } from '../state/MessageContext';
import { splitMessage } from '../state/stations';

function Pieces({ input }: { input: string }) {
  const content = useRef<HTMLSpanElement>(null);
  const pieces = splitMessage(input);
  useLayoutEffect(() => {
    let timer: number | undefined;
    let frame: number | undefined;
    const animations: Animation[] = [];
    let strip: HTMLElement | null = null;
    function clear() {
      if (timer !== undefined) window.clearTimeout(timer);
      if (frame !== undefined) cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      strip?.classList.remove('is-splitting');
    }
    function start() {
      strip = content.current?.closest<HTMLElement>('.strip') ?? null;
      const demo = strip?.closest('.rishi-demo');
      if (!strip || !demo) return;
      const targets = Array.from(demo.querySelectorAll<HTMLElement>('.piece-target'));
      const parts = Array.from(strip.querySelectorAll<HTMLElement>('.split-piece'));
      if (targets.length !== 3 || parts.length !== 3) return;
      const origin = strip.getBoundingClientRect();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      strip.classList.add('is-splitting');
      parts.forEach((part, index) => {
        const target = targets[index].getBoundingClientRect();
        const transform = `translate(${target.left - origin.left}px, ${target.top - origin.top}px)`;
        part.style.width = target.width + 'px';
        part.style.transform = transform;
        if (!reduced) {
          animations.push(part.animate([
            { transform: 'translate(0, 0)' }, { transform },
          ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }));
        }
      });
      timer = window.setTimeout(() => {
        if (reduced) { clear(); return; }
        parts.forEach(part => {
          animations.push(part.animate([
            { transform: part.style.transform }, { transform: 'translate(0, 0)' },
          ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }));
        });
        timer = window.setTimeout(clear, 420);
      }, reduced ? 900 : 1220);
    }
    frame = requestAnimationFrame(() => {
      const stripElement = content.current?.closest<HTMLElement>('.strip');
      if (stripElement?.getAnimations().length) timer = window.setTimeout(start, 420);
      else start();
    });
    return clear;
  }, [input]);
  return <>
    <span ref={content} className="whole-message">{input}</span>
    {pieces.map((piece, index) => <span className="split-piece" key={index} aria-hidden="true">{piece}</span>)}
  </>;
}

export function Rishi() {
  const input = useStationInput('rishi');
  return <div className="rishi-demo agent-rows">
    <Strip station="rishi" text={input}><Pieces input={input} /></Strip>
    {['Chanakya', 'Kavach', 'Engineer'].map(name =>
      <div className="agent-row" key={name}>
        <span className="small muted">{name}</span><span className="piece-target" />
      </div>)}
  </div>;
}
