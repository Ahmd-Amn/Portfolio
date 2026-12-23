import Link from 'next/link'
import type { Metadata } from 'next'
import { publicContent, type Item, type Kind } from '@/lib/data'
import { ExperienceRow, itemText, ProjectCard } from './portfolio-items'
import { publicSkillGroups } from '@/lib/public-skills'
import ProjectCarousel from './project-carousel'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { name } = await publicContent()
  return {
    title: `${name} | Portfolio`,
    description: `Selected work, experience, and ways to connect with ${name}.`
  }
}

const itemsOfKind = (items: Item[], kind: Kind) => items.filter((item) => item.kind === kind)

export default async function Home() {
  const { profile, items, name } = await publicContent()
  const projects = itemsOfKind(items, 'projects').sort(
    (first, second) =>
      Number(second.data.is_featured === 'yes') - Number(first.data.is_featured === 'yes')
  )
  const experience = itemsOfKind(items, 'experience')
  const skills = publicSkillGroups(items)
  const education = itemsOfKind(items, 'education')
  const certifications = itemsOfKind(items, 'certifications')

  const photo =
    profile?.photo_path && process.env.NEXT_PUBLIC_SUPABASE_URL
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/profile/${profile.photo_path}`
      : null
  const hasContact = Boolean(profile?.contact_email || profile?.social_links?.length)

  return (
    <>
      <header id="top" className="site-header">
        <Link className="wordmark" href="/">
          {name}
          <span className="mark">.</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          {hasContact && <a href="#contact">Contact</a>}
        </nav>
      </header>
      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="intro">Portfolio / {profile?.display_name || 'Welcome'}</p>
            <h1>{profile?.headline || 'Building useful things for people.'}</h1>
            <p className="lead">
              {profile?.short_bio ||
                'Explore selected projects, experience, and the skills behind the work.'}
            </p>
            <a className="primary-link" href="#work">
              Explore work
            </a>
          </div>
        </section>
        <section id="work" className="section wrap">
          <div className="section-heading">
            <h2>Selected work</h2>
            <p>Projects and the problems they address.</p>
          </div>
          {projects.length ? (
            <ProjectCarousel count={projects.length}>
              {projects.map((item) => <ProjectCard key={item.id} item={item} />)}
            </ProjectCarousel>
          ) : (
            <p className="empty">Projects will appear here when published.</p>
          )}
        </section>
        <section id="about" className="section about-band">
          <div className="wrap about-grid">
            <div>
              <h2>About</h2>
              {photo && (
                <img
                  className="profile-photo"
                  src={photo}
                  alt={`Portrait of ${name}`}
                  width="240"
                  height="240"
                />
              )}
            </div>
            <div>
              <p className="large-copy">
                {profile?.full_bio ||
                  profile?.short_bio ||
                  'A little more about the person behind the work will appear here soon.'}
              </p>
              {profile?.location && <p className="muted">Based in {profile.location}</p>}
            </div>
          </div>
        </section>
        <section id="experience" className="section wrap">
          <div className="section-heading">
            <h2>Experience</h2>
            <p>Where I have contributed.</p>
          </div>
          <div className="timeline">
            {experience.length ? (
              experience.map((item) => <ExperienceRow key={item.id} item={item} />)
            ) : (
              <p className="empty">Experience will appear here when published.</p>
            )}
          </div>
        </section>
        <section className="section wrap split-sections">
          <div>
            <h2>Skills</h2>
            {skills.length ? (
              <div className="skill-groups">
                {skills.map(({ category, names }) => (
                  <section className="skill-group" key={category}>
                    <h3>{category}</h3>
                    <ul>
                      {names.map((name, index) => (
                        <li key={`${name}-${index}`}>{name}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <p className="empty">Skills will appear here when published.</p>
            )}
          </div>
          <div>
            <h2>Education & certifications</h2>
            {education.map((item) => (
              <div className="study" key={item.id}>
                <h3>{itemText(item, 'qualification')}</h3>
                <p>
                  {itemText(item, 'institution')}
                  {itemText(item, 'field') && ` / ${itemText(item, 'field')}`}
                </p>
              </div>
            ))}
            {certifications.map((item) => (
              <div className="study" key={item.id}>
                <h3>{itemText(item, 'title')}</h3>
                <p>{itemText(item, 'issuer')}</p>
              </div>
            ))}
            {!education.length && !certifications.length && (
              <p className="empty">Education and certifications will appear here when published.</p>
            )}
          </div>
        </section>
        {hasContact && (
          <section id="contact" className="contact-band">
            <div className="wrap">
              <p className="intro">Get in touch</p>
              <h2>Let’s talk about what you’re building.</h2>
              {profile?.contact_email && (
                <a className="contact-email" href={`mailto:${profile.contact_email}`}>
                  {profile.contact_email}
                </a>
              )}
              <div className="socials">
                {profile?.social_links?.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="wrap footer">
        <span>
          © {new Date().getFullYear()} {name}
        </span>
      </footer>
    </>
  )
}
