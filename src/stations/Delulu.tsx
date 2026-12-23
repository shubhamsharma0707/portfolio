import { useEffect, useRef, useState } from 'react';
import { Strip, useStripStation } from '../components/Strip';
import { useStationInput } from '../state/MessageContext';

export function Delulu() {
  const input = useStationInput('delulu');
  const station = useStripStation();
  const [phase, setPhase] = useState<'waiting' | 'sent' | 'delivered' | 'read'>('waiting');
  const seen = useRef(false);
  useEffect(() => {
    const timers: number[] = [];
    if (station !== 'delulu') {
      if (seen.current) setPhase('read');
      return;
    }
    if (seen.current) return;
    seen.current = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('read'); return; }
    setPhase('waiting');
    timers.push(window.setTimeout(() => setPhase('sent'), 450));
    timers.push(window.setTimeout(() => setPhase('delivered'), 870));
    timers.push(window.setTimeout(() => setPhase('read'), 1270));
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [station, input]);
  const delivered = phase !== 'waiting';
  return <div className="chat-columns">
    <div><p className="small muted">You</p><Strip station="delulu" text={input} compact active={!delivered}>{input}</Strip></div>
    <div><p className="small muted">Someone on campus</p><Strip station="delulu" text={input} compact active={delivered}>{input}</Strip>
      {(phase === 'delivered' || phase === 'read') && <p className="small muted">Delivered{phase === 'read' && ' · Read'}</p>}</div>
  </div>;
}
