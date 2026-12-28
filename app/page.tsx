import Link from 'next/link';
import { HomeMotion, RateLimiterDiagram } from '@/components/home-motion';
import { Portrait } from '@/components/portrait';
import { OutsidePhotos } from '@/components/outside-photos';
import { EntryList } from '@/components/content-ui';
import { getEntries } from '@/lib/content';
import { profile } from '@/lib/profile';
import { asset } from '@/lib/asset';
export default function Home() {
  const projects = getEntries('projects');
  const featured = projects.filter(project => ['pennyvoice', 'esp32-quad-bot'].includes(project.slug));
  const notes = getEntries('writing');
  const diagrams: Record<string, { src: string; title: string }> = {
    'mathematics-for-machine-learning': { src: '/writing/mathematics-for-machine-learning/linear-fit.svg', title: 'Mathematics for machine learning' },
    'how-nand-flash-works': { src: '/writing/how-nand-flash-works/lifecycle.svg', title: 'How NAND flash works' },
    'google-docs-system-design': { src: '/writing/google-docs-system-design/architecture.svg', title: 'Concurrent edits & offline sync' },
    'rate-limiter': { src: '/projects/rate-limiter.svg', title: 'Rate limiters & shared state' },
  };
  return <>
    <HomeMotion />
    <section className="hero hero-identity page-width" aria-labelledby="intro">
      <div className="eyebrow"><span className="dot" /> {profile.location}</div>
      <h1 id="intro"><span className="hero-name">Pawan Mishra<span className="period">,</span></span><em className="hero-role">Software Engineer<span className="period">.</span></em></h1>
      <div className="hero-bottom"><p>{profile.positioning}</p><div className="hero-actions"><a className="text-link" href="#building">View projects <span aria-hidden="true">↓</span></a><a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div><p className="hero-proof">{profile.proofLine}</p></div>
      <Portrait />
      <div className="hero-footer"><span>SOFTWARE · SYSTEMS · ELECTRONICS</span><a href="#experience">EXPERIENCE ↓</a></div>
    </section>
    <section className="section page-width selected-work" id="building" aria-labelledby="building-title"><div className="section-label">01 / BUILDING</div><div className="section-content"><div className="section-heading"><h2 id="building-title">Right now I am working on ...</h2><Link href="/projects/" className="text-link">All projects <span aria-hidden="true">↗</span></Link></div><EntryList entries={featured} cards /></div></section>
    <section className="section page-width experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-label">02 / EXPERIENCE</div>
      <div className="section-content">
        <h2 id="experience-title">Experience.</h2>
        <ol className="career-timeline" aria-label="Career timeline, most recent first">
          {profile.experience.map(company => <li className="career-stop" data-motion-reveal key={company.company}>
            <span className="career-period">{company.period}</span>
            <div className="career-position">
              <div className="career-company"><span className="company-logo-slot"><img className={`company-logo ${company.logoClass}`} src={asset(company.logo)} width={company.logoWidth} height="32" alt="" /></span><h3>{company.company}</h3></div>
              <ol className="career-roles" aria-label={`Positions at ${company.company}`}>
                {company.roles.map(role => <li key={role.title}><p>{role.title}</p>{company.roles.length > 1 && <span className="role-period">{role.period}</span>}</li>)}
              </ol>
              <ul className="career-highlights">
                {company.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>
              <p className="career-skills">{company.skills}</p>
            </div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section page-width about-section" id="about" aria-labelledby="about-title">
      <div className="section-label">03 / ABOUT</div>
      <div className="section-content">
        <h2 id="about-title">A little context.</h2>
        {profile.about.map(paragraph => <p className="about-copy" key={paragraph}>{paragraph}</p>)}
        <h3 className="skills-title">What I work with</h3>
        <dl className="skill-groups">
          {profile.skillGroups.map(group => <div key={group.name}><dt>{group.name}</dt><dd>{group.skills}</dd></div>)}
        </dl>
        <p className="education-line"><span>{profile.education.period}</span>{profile.education.degree}, {profile.education.school}</p>
      </div>
    </section>
    <section className="section page-width engineering-notes" aria-labelledby="notes-title"><div className="section-label">04 / EXPLORING</div><div className="section-content"><div className="section-heading"><h2 id="notes-title">Engineering notes.</h2><Link href="/writing/" className="text-link">All notes <span aria-hidden="true">↗</span></Link></div><div className="notes-grid">{notes.map(note => {
      const diagram = diagrams[note.slug];
      return <Link className="note-card" href={`/writing/${note.slug}/`} key={note.slug}>{diagram && <div className="note-card-image">{note.slug === 'rate-limiter' ? <RateLimiterDiagram /> : <img src={asset(diagram.src)} alt="" width="820" height="600" loading="lazy" />}</div>}<span className="entry-meta">{note.topic}</span><h3>{diagram?.title ?? note.title}<span aria-hidden="true">↗</span></h3></Link>;
    })}</div>
      <p className="lede">I keep track of what I’m learning in Notion.</p>
      <a className="text-link" href="https://pawan-mishra.notion.site/pawan-kumar-mishra-me">Browse my learning database <span aria-hidden="true">↗</span></a>
    </div></section>
    <section className="section page-width outside" id="outside" aria-labelledby="outside-title"><div className="section-label">05 / FIELD NOTES</div><div className="section-content"><h2 id="outside-title">A few frames.</h2><OutsidePhotos /></div></section>
  </>;
}
