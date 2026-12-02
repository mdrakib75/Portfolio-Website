import { FiArrowUp } from 'react-icons/fi'
import { personal, navLinks, socialLinks } from '../data/portfolio'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-deep text-on-deep">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl font-bold">{personal.name}</p>
            <p className="mt-2 max-w-sm text-on-deep/70">{personal.title}. {personal.tagline}</p>

            <ul className="mt-6 flex gap-3" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-on-deep/25 text-lg transition-colors hover:bg-on-deep hover:text-deep"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-on-deep/70 transition-colors hover:text-on-deep">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-on-deep/15 pt-6 text-sm text-on-deep/70 sm:flex-row sm:items-center">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-on-deep">
            <FiArrowUp aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
