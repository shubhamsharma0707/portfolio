import { Strip } from '../components/Strip';
import { useMessage, useStationInput } from '../state/MessageContext';
import { wordDrift } from '../state/stations';

export function DocSentry() {
  const input = useStationInput('docsentry');
  const { state, dispatch } = useMessage();
  const current = state.log.find(entry => entry.station === 'docsentry')?.message ?? input;
  const documented = state.documentInput === null ? input : state.documented;
  const drift = wordDrift(documented, current);
  let wordIndex = 0;
  return <div className="demo-stack">
    <div className="documented"><span className="small muted">Documented</span><p>{documented.split(/(\s+)/).map((part, index) => {
      if (/^\s+$/.test(part) || !part) return part;
      return <span key={index} className={drift.changed.includes(wordIndex++) ? 'drift' : undefined}>{part}</span>;
    })}</p></div>
    <Strip station="docsentry" text={current} editable><textarea aria-label="Current message" value={current} maxLength={80} rows={1}
      onChange={event => dispatch({ type: 'run', run: { station: 'docsentry', edited: event.target.value.replace(/[\r\n]/g, ' ') } })} /></Strip>
    <div className="button-row"><button onClick={() => dispatch({ type: 'update-docs' })}>Update the docs</button>
      <span className={drift.count ? 'small drift' : 'small muted'}>{drift.count ? `${drift.count} ${drift.count === 1 ? 'word has' : 'words have'} drifted` : 'Docs match'}</span></div>
  </div>;
}
