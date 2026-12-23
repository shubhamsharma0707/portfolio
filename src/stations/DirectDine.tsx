import { Strip } from '../components/Strip';
import { useMessage, useStationInput } from '../state/MessageContext';
import type { Style } from '../state/stations';

export function DirectDine() {
  const input = useStationInput('direct-dine');
  const { state, dispatch } = useMessage();
  const run = state.runs.find(entry => entry.station === 'direct-dine');
  const selected = run?.station === 'direct-dine' ? run.style : 'Restaurant';
  return <div className="demo-stack">
    <div className="button-row">{(['Restaurant', 'Clinic', 'Shop'] as Style[]).map(style =>
      <button key={style} className={style === selected ? undefined : 'secondary'} aria-pressed={style === selected}
        onClick={() => dispatch({ type: 'run', run: { station: 'direct-dine', style } })}>{style}</button>)}</div>
    <div className={'style-preview style-' + selected.toLowerCase()}><Strip station="direct-dine" text={input}>{input}</Strip></div>
  </div>;
}
