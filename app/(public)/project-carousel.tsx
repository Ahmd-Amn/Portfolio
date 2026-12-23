'use client'

import { useRef, useState, type ReactNode } from 'react'

export default function ProjectCarousel({ children, count }: { children: ReactNode; count: number }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function slideOffset(index: number) {
    const element = track.current
    if (!element) return 0
    const slide = element.children[index] as HTMLElement | undefined
    const first = element.firstElementChild as HTMLElement | null
    return slide && first ? slide.offsetLeft - first.offsetLeft : 0
  }

  function updateActive() {
    const element = track.current
    if (!element) return
    const step = slideOffset(1)
    const nearest = step > 0 ? Math.round(element.scrollLeft / step) : 0
    setActive(Math.max(0, Math.min(count - 1, nearest)))
  }

  function move(direction: number) {
    const index = Math.max(0, Math.min(count - 1, active + direction))
    if (index === active) return
    track.current?.scrollTo({
      left: slideOffset(index),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }

  return (
    <div className="project-carousel">
      <div id="project-slides" className="project-grid" ref={track} onScroll={updateActive}>
        {children}
      </div>
      {count > 1 && (
        <div className="project-carousel-controls" role="group" aria-label="Project slideshow controls">
          <button
            type="button"
            aria-label="Previous project"
            aria-controls="project-slides"
            aria-disabled={active === 0}
            onClick={() => move(-1)}
          >
            <span aria-hidden="true">←</span> Previous
          </button>
          <span className="project-position" aria-live="polite">
            {active + 1} / {count}
          </span>
          <button
            type="button"
            aria-label="Next project"
            aria-controls="project-slides"
            aria-disabled={active === count - 1}
            onClick={() => move(1)}
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  )
}
