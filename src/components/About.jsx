import { FiDownload } from 'react-icons/fi'
import { personal, about } from '../data/portfolio'
import { asset } from '../utils/asset'
import SafeImage from './SafeImage'
import SectionHeading from './SectionHeading'

export default function About() {
  // Shown until you add your own photo to public/images/profile.jpg
  const placeholder = (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-signal-soft text-signal-dark">
      <span className="font-display text-7xl font-bold">{personal.name.charAt(0)}</span>
      <span className="text-sm"></span>
    </div>
  )

  return (
    <section id="about" aria-labelledby="about-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="about-title" title="About me" />

        <div className="mt-14 grid items-start gap-14 md:grid-cols-5">
          <div className="isolate mx-auto w-full max-w-xs md:col-span-2 md:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-2xl border-2 border-ink"
              />
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
                <SafeImage
                  src={personal.profileImage}
                  alt={`Portrait of ${personal.name}`}
                  className="h-full w-full object-cover"
                  fallback={placeholder}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {about.intro}
            </p>

            <h3 className="mt-10 text-xl font-bold">Background</h3>
            <div className="mt-3 max-w-prose space-y-4 leading-relaxed text-muted">
              {about.background.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-bold">Goals</h3>
            <div className="mt-3 max-w-prose space-y-4 leading-relaxed text-muted">
              {about.goals.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <a
              href={asset(personal.resume)}
              download
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-signal"
            >
              <FiDownload aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
