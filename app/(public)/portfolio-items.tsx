import Link from 'next/link'
import type { Item } from '@/lib/data'
import { displayDate } from '@/lib/dates'
import ProjectImage from './project-image'

export const itemText = (item: Item, key: string) => String(item.data[key] || '')

export function ProjectCard({ item }: { item: Item }) {
  const title = itemText(item, 'title')
  const href = `/projects/${itemText(item, 'slug')}`
  const imagePath = itemText(item, 'cover_path')
  const featured = item.data.is_featured === 'yes'

  return (
    <article className="project">
      {imagePath && (
        <div className="project-image-link">
          <ProjectImage
            className="project-image"
            src={`/api/project-media/${imagePath}`}
            alt={`${title} cover`}
            loading="lazy"
            width="640"
            height="400"
          />
        </div>
      )}
      <div className="project-top">
        <span>{itemText(item, 'technologies') || 'Project'}</span>
      </div>
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <p>{itemText(item, 'summary')}</p>
      <div className="project-footer">
        <Link className="text-link" href={href}>
          View project
        </Link>
        {featured && <span className="featured-tag">Featured</span>}
      </div>
    </article>
  )
}

export function ExperienceRow({ item }: { item: Item }) {
  const endDate = itemText(item, 'end_date')
  const location = itemText(item, 'location')
  const achievements = itemText(item, 'achievements')

  return (
    <article className="timeline-row">
      <div className="date">
        {displayDate(itemText(item, 'start_date'))}
        {endDate && ` – ${displayDate(endDate)}`}
      </div>
      <div>
        <h3>{itemText(item, 'role')}</h3>
        <p className="muted">
          {itemText(item, 'organization')}
          {location && ` / ${location}`}
        </p>
        <p>{itemText(item, 'summary')}</p>
        {achievements && (
          <ul>
            {achievements
              .split('\n')
              .filter(Boolean)
              .map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
          </ul>
        )}
      </div>
    </article>
  )
}
