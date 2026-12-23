import { Fragment, useState, useEffect, useRef } from 'react';
import { projects, email } from './content/projects';
import { Strip, StripProvider } from './components/Strip';
import { Station } from './components/Station';
import { Progress } from './components/Progress';
import { Rishi } from './stations/Rishi';
import { Vaya } from './stations/Vaya';
import { DocSentry } from './stations/DocSentry';
import { OfficeHours } from './stations/OfficeHours';
import { Delulu } from './stations/Delulu';
import { Dineo } from './stations/Dineo';
import { DirectDine } from './stations/DirectDine';
import { MessageProvider, useMessage } from './state/MessageContext';
import { defaultMessage } from './state/message';
import './styles/tokens.css';
import './styles/site.css';

const demonstrations = [<Rishi />, <Vaya />, <DocSentry />, <OfficeHours />, <Delulu />, <Dineo />, <DirectDine />];

function App() {
  const { state, dispatch } = useMessage();
  const [draft, setDraft] = useState('');
  const [session, setSession] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [copyNotice, setCopyNotice] = useState('');
  const previousLog = useRef(new Map<string, string>());
  useEffect(() => {
    const changed = state.log.filter(entry => previousLog.current.get(entry.station) !== entry.logLine);
    previousLog.current = new Map(state.log.map(entry => [entry.station, entry.logLine]));
    setAnnouncement(changed.map(entry => entry.logLine).join('. '));
    setCopyNotice('');
  }, [state.log]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyNotice('Email copied.');
    } catch {
      setCopyNotice('Copy unavailable. Email: ' + email);
    }
  }
  const arrival = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!arrival.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        dispatch({ type: 'visit', station: 'direct-dine' });
      }
    }, { threshold: 0.15 });
    observer.observe(arrival.current);
    return () => observer.disconnect();
  }, [dispatch]);
  function reset() {
    setDraft('');
    setCopyNotice('');
    setSession(value => value + 1);
    dispatch({ type: 'reset', message: '' });
  }
  return <>
    <header className="site-header">
      <div className="header-inner">
        <a className="name" href="#opening">Shubham Sharma</a>
        <nav aria-label="Main navigation"><a href="/plain">Plain version</a><a href="#arrival">Contact</a></nav>
      </div>
    </header>
    <main>
      <section className="station opening" id="opening" data-strip-station="opening">
        <div className="station-content">
          <div className="station-copy">
            <h1 className="lead">Write one message. I’ll show you what my work does with it.</h1>
            <p className="small muted intro">I’m Toxic. I build full-stack apps and multi-agent AI systems. 2x hackathon winner, Newton School of Technology, Rishihood University.</p>
          </div>
          <div className="action-area">
            <form className="opening-form" onSubmit={event => {
              event.preventDefault();
              setSession(value => value + 1);
              dispatch({ type: 'reset', message: draft });
              document.getElementById('rishi')?.scrollIntoView();
            }}>
              <Strip station="opening" text={draft || defaultMessage} editable><textarea aria-label="Your message" placeholder={defaultMessage} maxLength={80} rows={1}
                value={draft} onChange={event => {
                  setDraft(event.target.value);
                  dispatch({ type: 'reset', message: event.target.value });
                }}
                onKeyDown={event => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }} /></Strip>
              <button type="submit">Send it through</button>
            </form>
          </div>
        </div>
        <Progress />
      </section>
      {projects.map((project, index) => <Station key={project.id} project={project}><Fragment key={session + ':' + state.original}>{demonstrations[index]}</Fragment></Station>)}
      <section ref={arrival} className="station" id="arrival" data-strip-station="arrival">
        <div className="station-content">
          <div className="station-copy"><h2>Arrival</h2><p className="lead">It reached me. Send it?</p></div>
          <div className="action-area demo-stack">
            <Strip station="arrival" text={state.current}>{state.current}</Strip>
            <div className="message-log">{state.log.map(entry => <p className="small muted" key={entry.station}>{entry.logLine}</p>)}</div>
            <div className="button-row"><a className="button" href={'mailto:' + email + '?subject=From%20your%20portfolio&body=' + encodeURIComponent(state.current)}>Send to Shubham</a><button className="secondary" onClick={copyEmail}>Copy email</button></div>
            {copyNotice && <p className="small muted">{copyNotice}</p>}
            <div className="project-links"><a href="https://github.com/shubhamsharma0707">GitHub</a><a href="https://linkedin.com/in/shubham-sharma-9247393aa">LinkedIn</a><a href="#opening" onClick={reset}>Write another</a></div>
          </div>
        </div>
        <Progress />
      </section>
    </main>
    <div className="visually-hidden" aria-live="polite" aria-atomic="true">{copyNotice || announcement}</div>
  </>;
}

export default function Experience() {
  return <MessageProvider><StripProvider><App /></StripProvider></MessageProvider>;
}
