import { useLayoutEffect, useRef } from 'react';
import { Strip, useStripStation } from '../components/Strip';
import { useStationInput } from '../state/MessageContext';
import { pickupToken } from '../state/stations';

export function Dineo() {
  const input = useStationInput('dineo');
  const station = useStripStation();
  const stub = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (station !== 'dineo' || !stub.current) return;
    const element = stub.current;
    element.style.transform = 'translateY(8px) rotate(4deg)';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = element.animate([
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: 'translateY(8px) rotate(4deg)' },
    ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    return () => animation.cancel();
  }, [station, input]);
  return <div className="demo-stack">
    <div className="order-strip"><Strip station="dineo" text={input}>{input}</Strip><div ref={stub} className="stub">{pickupToken(input)}</div></div>
    <p className="small muted">Ready in a few minutes</p>
  </div>;
}
