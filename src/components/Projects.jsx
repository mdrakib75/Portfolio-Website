import { FiExternalLink } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa6'
import { projects } from '../data/portfolio'
import SafeImage from './SafeImage'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="projects-title" title="Projects">
          A selection of things I have built. Each one taught me something new about shipping
          real software.
        </SectionHeading>

        <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-signal">
                <div className="aspect-[16/10] overflow-hidden bg-deep">
                  <SafeImage
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallback={
                      <div
                        aria-hidden="true"
                        className="grid h-full w-full place-items-center font-display text-5xl font-bold text-on-deep"
                      >
                        {project.title}
                      </div>
                    }
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-signal-soft px-2.5 py-1 text-xs font-semibold text-signal-dark"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-signal"
                    >
                      <FiExternalLink aria-hidden="true" />
                      Live Demo
                      <span className="sr-only"> of {project.title}</span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
                    >
                      <FaGithub aria-hidden="true" />
                      GitHub
                      <span className="sr-only"> repository for {project.title}</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
