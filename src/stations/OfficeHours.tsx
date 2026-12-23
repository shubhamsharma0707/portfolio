import { Strip, useStripStation } from '../components/Strip';
import { useEffect, useRef, useState } from 'react';
import { useMessage, useStationInput } from '../state/MessageContext';
import { teachingReply } from '../state/stations';

export function OfficeHours() {
  const input = useStationInput('office-hours');
  const { dispatch } = useMessage();
  const [asked, setAsked] = useState(false);
  const station = useStripStation();
  const seen = useRef(false);
  useEffect(() => {
    if (station === 'office-hours') seen.current = true;
    else if (seen.current) setAsked(true);
  }, [station]);
  const word = teachingReply(input);
  return <div className="demo-stack">
    <Strip station="office-hours" text={input}>{input}</Strip>
    <div className="button-row"><button onClick={() => { setAsked(true); dispatch({ type: 'run', run: { station: 'office-hours' } }); }}>Teach me</button></div>
    {asked && word && <p>What do you mean by ‘<u>{word}</u>’?</p>}
  </div>;
}
