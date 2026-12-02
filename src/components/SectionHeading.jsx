export default function SectionHeading({ id, title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-4xl font-bold sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  )
}
