'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { isAdminLinkActive } from '@/lib/admin-navigation'
import { signOut } from './sign-out'

const primaryLinks = [
  ['Overview', '/admin', 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
  ['Experience', '/admin/experience', 'M3 7h18v14H3z M8 7V3h8v4 M3 12h18 M10 12v2h4v-2'],
  ['Projects', '/admin/projects', 'M3 6h7l2 3h9v11H3z M3 6V4h7l2 2h9v3'],
  ['Skills', '/admin/skills', 'm8 5-6 7 6 7 M16 5l6 7-6 7 M14 4l-4 16']
] as const

const moreLinks = [
  ['Education', '/admin/education'],
  ['Certifications', '/admin/certifications'],
  ['Profile & contact', '/admin/settings'],
  ['Photo', '/admin/settings/profile'],
  ['CV', '/admin/cv'],
  ['View site', '/']
] as const

export default function AdminNavigation({ name }: { name: string }) {
  const [open, setOpen] = useState(false)
  const moreButton = useRef<HTMLButtonElement>(null)
  const bottomNav = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const active = (href: string) => isAdminLinkActive(pathname, href)
  const moreActive = moreLinks.some(([, href]) => active(href))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !bottomNav.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return (
    <>
      <aside className="admin-nav">
        <div className="admin-nav-heading">
          <div className="admin-nav-brand">
            <strong>{name}</strong>
            <span>Admin</span>
          </div>
        </div>
        <nav className="admin-links" aria-label="Admin navigation">
          {[...primaryLinks, ...moreLinks].map(([label, href]) => (
            <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
          <form action={signOut}>
            <button className="secondary">Sign out</button>
          </form>
        </nav>
      </aside>
      <nav
        className="admin-bottom-nav"
        ref={bottomNav}
        aria-label="Mobile admin navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false)
            moreButton.current?.focus()
          }
        }}
      >
        {primaryLinks.map(([label, href, path]) => (
          <Link
            className="admin-bottom-tab"
            key={href}
            href={href}
            aria-current={active(href) ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={path} />
            </svg>
            <span>{label}</span>
          </Link>
        ))}
        <button
          ref={moreButton}
          className="admin-bottom-tab"
          data-active={moreActive || open}
          type="button"
          aria-expanded={open}
          aria-controls="admin-more-links"
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
          <span>More</span>
        </button>
        <div className="admin-more-menu" id="admin-more-links" hidden={!open}>
          {moreLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <form action={signOut}>
            <button className="secondary">Sign out</button>
          </form>
        </div>
      </nav>
    </>
  )
}
