import { email, projects } from '../content/projects';

export function Plain({ hasResume = false }: { hasResume?: boolean }) {
  return <html lang="en">
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="Shubham Sharma’s developer portfolio in plain text." />
      <title>Shubham Sharma, developer</title>
      <link rel="stylesheet" href="/plain.css" />
    </head>
    <body>
      <main className="plain-page">
        <header>
          <h1>Shubham Sharma</h1>
          <p>I build full-stack apps and multi-agent AI systems.</p>
          <p className="muted">Newton School of Technology, Rishihood University.</p>
          <a href="/">Interactive version</a>
        </header>
        <section aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          {projects.map(project => <article key={project.id}>
            <h3>{project.name}</h3>
            <p>{project.plain.join(' ')}</p>
            {project.stack && <p className="muted">Stack: {project.stack}</p>}
            {project.links && <nav aria-label={project.name + ' links'}>
              {project.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>}
          </article>)}
        </section>
        <footer>
          <h2>Contact</h2>
          <a href={'mailto:' + email}>{email}</a>
          <nav aria-label="Contact links">
            <a href="https://github.com/shubhamsharma0707">GitHub</a>
            <a href="https://linkedin.com/in/shubham-sharma-9247393aa">LinkedIn</a>
          </nav>
          {hasResume && <a href="/resume.pdf">Résumé</a>}
        </footer>
      </main>
    </body>
  </html>;
}
