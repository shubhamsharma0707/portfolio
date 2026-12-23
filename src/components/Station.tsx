import { useEffect, useRef } from 'react';
import type { Project } from '../content/projects';
import { useMessage } from '../state/MessageContext';
import type { StationId } from '../state/stations';
import { Progress } from './Progress';

export function Station({ project, children }: {
  project: Project; children: React.ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const { dispatch } = useMessage();
  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        dispatch({ type: 'visit', station: project.id as StationId });
      }
    }, { threshold: 0.15 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [dispatch, project.id]);
  return <section ref={section} className="station" id={project.id} data-strip-station={project.id} aria-labelledby={project.id + '-title'}>
    <div className="station-content">
      <div className="station-copy">
        <h2 id={project.id + '-title'}>{project.name}</h2>
        <p className="lead">{project.lead}</p>
        <p className="instruction">{project.instruction}</p>
        {project.detail && <p className="small muted detail">{project.detail}</p>}
        {project.links && <div className="project-links">{project.links.map(link =>
          <a key={link.href} href={link.href}>{link.label}</a>)}</div>}
      </div>
      <div className="action-area">
        <div className="demonstration">{children}</div>
        <p className="small muted demo-caption">A small demonstration, not the live system.</p>
      </div>
    </div>
    <Progress />
  </section>;
}
