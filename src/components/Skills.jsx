import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="skills-title" title="Skills">
          The tools I use to design, build and ship full-stack web apps.
        </SectionHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ name, icon: Icon, note }) => (
            <li
              key={name}
              className="group flex items-start gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-signal"
            >
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-lg bg-signal-soft text-2xl text-signal transition-colors group-hover:bg-signal group-hover:text-paper"
              >
                <Icon />
              </span>
              <div>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-1 text-sm leading-snug text-muted">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
