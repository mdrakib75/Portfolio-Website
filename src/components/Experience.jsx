import { timeline } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-y border-line bg-surface py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="experience-title" title="Experience and education">
              Where I have worked and studied, newest first.
            </SectionHeading>
          </div>
        </div>

        <ol className="ml-2 border-l-2 border-line lg:col-span-8">
          {timeline.map((item) => (
            <li key={`${item.org}-${item.period}`} className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[9px] top-1.5 size-4 rounded-full border-2 border-surface ${
                  item.type === 'experience' ? 'bg-signal' : 'bg-marker'
                }`}
              />
              <p className="text-sm font-semibold text-signal-dark">
                {item.period}
                <span className="font-normal text-muted">
                  {' '}
                  ({item.type === 'experience' ? 'Experience' : 'Education'})
                </span>
              </p>
              <h3 className="mt-1 text-xl font-bold">{item.role}</h3>
              <p className="font-medium text-muted">{item.org}</p>
              <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
