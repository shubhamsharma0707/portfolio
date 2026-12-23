import { Strip, useStripStation } from '../components/Strip';
import { useMessage, useStationInput } from '../state/MessageContext';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export function Vaya() {
  const input = useStationInput('vaya');
  const { dispatch } = useMessage();
  const [choice, setChoice] = useState<boolean | null>(null);
  const station = useStripStation();
  const seen = useRef(false);
  const gate = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (station === 'vaya') seen.current = true;
    else if (seen.current) setChoice(value => value ?? false);
  }, [station]);
  useLayoutEffect(() => {
    if (!gate.current) return;
    const bar = gate.current;
    bar.style.visibility = 'visible';
    if (choice === null) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bar.style.visibility = 'hidden';
      return;
    }
    const animation = bar.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(-16px)', opacity: 0 },
    ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    animation.onfinish = () => { bar.style.visibility = 'hidden'; };
    return () => animation.cancel();
  }, [choice]);
  function choose(allow: boolean) {
    setChoice(allow);
    dispatch({ type: 'run', run: { station: 'vaya', allow } });
  }
  return <div className="demo-stack">
    <Strip station="vaya" text={input + (choice ? '!' : '')}>{input}{choice ? '!' : ''}</Strip>
    <div className="gate-track" aria-hidden="true"><div ref={gate} className="gate" /></div>
    <div className="button-row"><button onClick={() => choose(true)}>Allow</button><button className="secondary" onClick={() => choose(false)}>Refuse</button></div>
  </div>;
}
