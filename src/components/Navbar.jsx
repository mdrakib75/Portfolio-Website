import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { personal, navLinks } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navLinks.map((link) => link.href.slice(1)))

  // Add a background to the bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const barStyle =
    scrolled || open ? 'border-line bg-paper/95 backdrop-blur' : 'border-transparent bg-transparent'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${barStyle}`}>
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a href="#home" className="flex items-center gap-3 font-display text-lg font-bold">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg bg-ink text-paper"
          >
            {personal.name.charAt(0)}
          </span>
          {personal.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-ink ${
                    isActive ? 'bg-signal-soft text-signal-dark' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Hamburger button (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-md text-ink transition-colors hover:bg-signal-soft md:hidden"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-paper px-5 pb-4 pt-2 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-signal-soft"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
