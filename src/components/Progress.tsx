import { projects } from '../content/projects';
import { useMessage } from '../state/MessageContext';
import { useStripStation } from './Strip';

export function Progress() {
  const { state } = useMessage();
  const current = useStripStation();
  const visited = state.log.length;
  return <nav className="progress" aria-label="Project progress">
    <div className="progress-marks">
      {projects.map(project => {
        const seen = state.log.some(entry => entry.station === project.id);
        return <button key={project.id} type="button"
          className={'progress-link' + (seen ? ' visited' : '')}
          aria-label={project.name} aria-current={current === project.id ? 'step' : undefined}
          onClick={() => { window.location.hash = project.id; }}>
          <span />
        </button>;
      })}
    </div>
    <span className="small muted">{visited} of 7</span>
  </nav>;
}
