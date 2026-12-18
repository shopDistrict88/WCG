import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  serviceMenuLinks,
  industryMenuLinks,
  isPrimaryNavActive,
  primaryNav,
  ventureMenuExtras,
  ventureMenuFeatured,
  ventureStageLinks,
  type PrimaryNavId,
} from '../content/navigation'
import { getVentureBySlug } from '../content/ventures'
import { siteMeta } from '../content/site'
import { siteRoutes } from '../content/site-routes'
import { statusLabels } from '../content/site'
import { SearchTrigger } from './wcg/Search'

const featuredVentures = ventureMenuFeatured.flatMap((item) => {
  const venture = getVentureBySlug(item.slug)
  if (!venture) return []
  return [
    {
      href: item.href,
      name: venture.name,
      status: statusLabels[venture.status] ?? venture.status,
    },
  ]
})

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<PrimaryNavId | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<PrimaryNavId | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const menuId = useId()
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number>(0)

  const isSectionActive = (href: string) => isPrimaryNavActive(location.pathname, href)
  const isHome = location.pathname === siteRoutes.home

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setMobileExpanded(null)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
      window.removeEventListener('keydown', onKey)
      menuButtonRef.current?.focus()
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  const cancelClose = () => {
    window.clearTimeout(closeTimer.current)
  }

  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120)
  }

  const openDesktopMenu = (id: PrimaryNavId) => {
    cancelClose()
    setOpenMenu(id)
  }

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top,0)] transition-[border-color,background-color] duration-150 ${
        scrolled || mobileOpen || openMenu ? 'bg-paper border-b border-mineral' : 'bg-paper border-b border-transparent'
      }`}
    >
      <div className="wcg-container flex items-center justify-between h-12 md:h-14">
        <Link
          to={siteRoutes.home}
          aria-current={isHome ? 'page' : undefined}
          className={`font-display text-[1.05rem] md:text-lg tracking-tight wcg-focus transition-opacity duration-150 ${
            isHome ? 'text-ink' : 'text-ink hover:opacity-60'
          }`}
          onClick={() => setMobileOpen(false)}
        >
          {siteMeta.shortName}
        </Link>

        <div className="flex items-center gap-3 lg:gap-6">
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary">
          {primaryNav.map((link) => {
            const active = isSectionActive(link.href)
            const hasMenu = Boolean(link.menu)
            const expanded = openMenu === link.id

            return (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={() => {
                  if (hasMenu) openDesktopMenu(link.id)
                  else {
                    cancelClose()
                    setOpenMenu(null)
                  }
                }}
              >
                <Link
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  aria-expanded={hasMenu ? expanded : undefined}
                  aria-haspopup={hasMenu ? 'true' : undefined}
                  className={`wcg-nav-link wcg-focus ${active ? 'wcg-nav-link--active' : ''}`}
                  onFocus={() => {
                    if (!hasMenu) setOpenMenu(null)
                  }}
                  onKeyDown={(event) => {
                    if (hasMenu && event.key === 'ArrowDown') {
                      event.preventDefault()
                      openDesktopMenu(link.id)
                      window.requestAnimationFrame(() => {
                        document.querySelector<HTMLElement>('[data-mega-first]')?.focus()
                      })
                    }
                  }}
                >
                  {link.label}
                </Link>
              </div>
            )
          })}
        </nav>
        <SearchTrigger />
        <button
          ref={menuButtonRef}
          type="button"
          className={`lg:hidden min-h-[44px] px-1 -mr-1 text-caption tracking-[0.14em] uppercase text-ink hover:opacity-60 transition-opacity duration-150 wcg-focus ${
            mobileOpen ? 'invisible' : ''
          }`}
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label="Open menu"
        >
          Menu
        </button>
        </div>
      </div>

      {openMenu && (
        <div className="hidden lg:block" role="region" aria-label={`${openMenu} index`}>
          <MegaPanel menu={openMenu} />
        </div>
      )}

      {mobileOpen && (
        <div
          id={menuId}
          className="lg:hidden fixed inset-0 z-[60] w-full h-dvh bg-paper flex flex-col pt-[env(safe-area-inset-top,0)]"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between h-12 w-full px-[var(--space-inline)] shrink-0">
            <Link
              to={siteRoutes.home}
              className="font-display text-[1.05rem] tracking-tight text-ink wcg-focus"
              onClick={() => setMobileOpen(false)}
            >
              {siteMeta.shortName}
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              className="min-h-[44px] px-1 text-caption tracking-[0.14em] uppercase text-ink hover:opacity-60 transition-opacity duration-150 wcg-focus"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              Close
            </button>
          </div>

          <nav
            className="flex-1 overflow-y-auto px-[var(--space-inline)] pb-16 pt-8"
            aria-label="Primary"
          >
            <SearchTrigger className="mb-8" onOpen={() => setMobileOpen(false)} />
            {primaryNav.map((link) => {
              const active = isSectionActive(link.href)
              const expanded = mobileExpanded === link.id
              const children =
                link.menu === 'ventures'
                  ? [...ventureStageLinks, ...ventureMenuExtras]
                  : link.menu === 'industries'
                    ? industryMenuLinks
                    : link.menu === 'capabilities'
                      ? serviceMenuLinks
                      : null

              return (
                <div key={link.id} className="border-b border-mineral/70 py-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <Link
                      to={link.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`wcg-nav-mobile wcg-focus ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}
                    >
                      {link.label}
                    </Link>
                    {children && (
                      <button
                        type="button"
                        className="shrink-0 min-h-[44px] text-caption tracking-[0.14em] uppercase text-muted hover:text-ink wcg-focus"
                        aria-expanded={expanded}
                        aria-controls={`${link.id}-index`}
                        onClick={() => setMobileExpanded(expanded ? null : link.id)}
                      >
                        {expanded ? 'Close' : 'Index'}
                      </button>
                    )}
                  </div>
                  {children && expanded && (
                    <ul id={`${link.id}-index`} className="mt-4 mb-4 space-y-3">
                      {children.map((item) => (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block no-underline wcg-focus"
                          >
                            <span className="text-sm tracking-[0.08em] uppercase text-ink">{item.label}</span>
                            {item.description && (
                              <span className="mt-1 block wcg-caption text-muted max-w-sm">{item.description}</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}

function MegaPanel({ menu }: { menu: PrimaryNavId }) {
  if (menu === 'ventures') {
    return (
      <div className="wcg-mega">
        <div className="wcg-container py-8 grid grid-cols-12 gap-8">
          <div className="col-span-5">
            <p className="wcg-meta mb-5">Ventures</p>
            <ul className="space-y-3">
              {ventureStageLinks.map((item, index) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    data-mega-first={index === 0 ? '' : undefined}
                    className="group block no-underline wcg-focus"
                  >
                    <span className="text-sm tracking-[0.08em] uppercase text-ink group-hover:opacity-60 transition-opacity duration-150">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="mt-1 block wcg-caption text-muted">{item.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-mineral">
              {ventureMenuExtras.map((item) => (
                <Link key={item.href} to={item.href} className="wcg-link text-small wcg-focus">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-7">
            <p className="wcg-meta mb-5">Selected</p>
            <ul className="space-y-0">
              {featuredVentures.map((venture) => (
                <li key={venture.href} className="border-t border-mineral">
                  <Link
                    to={venture.href}
                    className="flex items-baseline justify-between gap-4 py-3 no-underline wcg-focus group"
                  >
                    <span className="font-display text-lg text-ink group-hover:opacity-60 transition-opacity duration-150">
                      {venture.name}
                    </span>
                    <span className="wcg-caption shrink-0">{venture.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/ventures" className="inline-block mt-6 wcg-link text-small wcg-focus">
              Full directory
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (menu === 'industries') {
    return (
      <div className="wcg-mega">
        <div className="wcg-container py-8">
          <p className="wcg-meta mb-6">Industries</p>
          <ul className="grid grid-cols-3 gap-x-10 gap-y-6">
            {industryMenuLinks.map((item, index) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  data-mega-first={index === 0 ? '' : undefined}
                  className="group block no-underline wcg-focus"
                >
                  <span className="text-sm tracking-[0.08em] uppercase text-ink group-hover:opacity-60 transition-opacity duration-150">
                    {item.label}
                  </span>
                  {item.description && (
                    <span className="mt-1 block wcg-caption text-muted">{item.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  if (menu === 'capabilities') {
    return (
      <div className="wcg-mega">
        <div className="wcg-container py-8">
          <p className="wcg-meta mb-6">Services</p>
          <ul className="grid grid-cols-4 gap-x-8 gap-y-6">
            {serviceMenuLinks.map((item, index) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  data-mega-first={index === 0 ? '' : undefined}
                  className="group block no-underline wcg-focus"
                >
                  <span className="text-sm tracking-[0.08em] uppercase text-ink group-hover:opacity-60 transition-opacity duration-150">
                    {item.label}
                  </span>
                  {item.description && (
                    <span className="mt-1 block wcg-caption text-muted">{item.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/capabilities" className="inline-block mt-8 wcg-link text-small wcg-focus">
            Internal capabilities
          </Link>
        </div>
      </div>
    )
  }

  return null
}
