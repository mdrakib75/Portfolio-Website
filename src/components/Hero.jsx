import { FiArrowUpRight } from 'react-icons/fi'
import { personal, heroStack, socialLinks } from '../data/portfolio'

// Staggered entrance. This is the one animated moment on the page.
// It is switched off automatically for people who prefer reduced motion.
const rise = 'animate-rise motion-reduce:animate-none'
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// The rows of the "API response" panel. Edit the values in data/portfolio.js.
const rows = [
  { key: 'name', value: personal.name },
  { key: 'role', value: personal.title },
  { key: 'location', value: personal.location },
  { key: 'stack', value: heroStack },
  { key: 'openToWork', value: true },
]

function renderValue(value) {
  if (Array.isArray(value)) {
    return (
      <>
        [
        {value.map((item, i) => (
          <span key={item}>
            <span className="text-marker">"{item}"</span>
            {i < value.length - 1 && ', '}
          </span>
        ))}
        ]
      </>
    )
  }
  if (typeof value === 'boolean') return <span className="text-[#ff9f7a]">{String(value)}</span>
  return <span className="text-marker">"{value}"</span>
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="flex min-h-screen items-center pb-20 pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1
            id="hero-title"
            className={`${rise} mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl`}
            style={delay(80)}
          >
            Hi, I'm {personal.name}.
          </h1>

          <p
            className={`${rise} mt-4 font-display text-2xl font-semibold text-signal sm:text-3xl`}
            style={delay(160)}
          >
            {personal.title}
          </p>

          <p
            className={`${rise} mt-6 max-w-xl text-lg leading-relaxed text-muted`}
            style={delay(240)}
          >
            {personal.tagline}
          </p>

          <div className={`${rise} mt-9 flex flex-wrap gap-3`} style={delay(320)}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-signal"
            >
              View Projects
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              Contact Me
            </a>
          </div>

          <ul className={`${rise} mt-9 flex gap-3`} style={delay(400)} aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-line bg-surface text-lg text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative "API response" panel (hidden from screen readers) */}
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-2xl bg-deep font-mono text-sm text-on-deep shadow-xl shadow-black/20 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs">
            <span className="text-on-deep/70">GET /developers/{personal.name.toLowerCase()}</span>
            <span className="rounded bg-[#7fd1be]/15 px-2 py-0.5 font-medium text-[#7fd1be]">
              200 OK
            </span>
          </div>
          <pre className="overflow-x-auto px-5 py-5 leading-7">
            <code>
              <span className={`${rise} block`} style={delay(500)}>
                {'{'}
              </span>
              {rows.map((row, i) => (
                <span
                  key={row.key}
                  className={`${rise} block pl-5`}
                  style={delay(650 + i * 170)}
                >
                  <span className="text-[#7fd1be]">"{row.key}"</span>: {renderValue(row.value)}
                  {i < rows.length - 1 && ','}
                </span>
              ))}
              <span className={`${rise} block`} style={delay(650 + rows.length * 170)}>
                {'}'}
              </span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
