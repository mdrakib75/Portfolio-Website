import { useState } from 'react'
import { FiMail, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { personal, socialLinks } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const emptyForm = { name: '', email: '', message: '' }

// Returns an error message for one field, or '' if the field is fine.
function validateField(field, value) {
  const text = value.trim()
  if (field === 'name') {
    return text.length < 2 ? 'Enter your name (at least 2 characters).' : ''
  }
  if (field === 'email') {
    if (!text) return 'Enter your email address.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)
      ? ''
      : 'Enter a valid email address, like name@example.com.'
  }
  if (field === 'message') {
    return text.length < 10 ? 'Write a message of at least 10 characters.' : ''
  }
  return ''
}

function validateAll(values) {
  const errors = {}
  Object.keys(values).forEach((field) => {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  })
  return errors
}

const inputBase =
  'mt-2 w-full rounded-lg border bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30'

export default function Contact() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // Once a field shows an error, re-check it while the visitor types.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validateAll(values)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    // Option 1: send through a form service such as Formspree.
    if (personal.contactEndpoint) {
      setStatus('sending')
      try {
        const response = await fetch(personal.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!response.ok) throw new Error('Request failed')
        setStatus('sent')
        setValues(emptyForm)
      } catch {
        setStatus('error')
      }
      return
    }

    // Option 2 (default): open the visitor's email app with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': errors[field] ? 'true' : 'false',
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: `${inputBase} ${errors[field] ? 'border-red-700 dark:border-red-400' : 'border-line'}`,
  })

  const renderError = (field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
        {errors[field]}
      </p>
    ) : null

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading id="contact-title" title="Contact">
            Have a project, an internship or a question? Send me a message and I will reply as
            soon as I can.
          </SectionHeading>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-3 font-medium hover:text-signal"
              >
                <FiMail aria-hidden="true" className="text-xl text-signal" />
                {personal.email}
              </a>
            </li>
            <li className="flex items-center gap-3 font-medium">
              <FiMapPin aria-hidden="true" className="text-xl text-signal" />
              {personal.location}
            </li>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium hover:text-signal"
                >
                  <Icon aria-hidden="true" className="text-xl text-signal" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-3"
        >
          <div>
            <label htmlFor="contact-name" className="font-semibold">
              Name
            </label>
            <input type="text" autoComplete="name" placeholder="Your full name" {...fieldProps('name')} />
            {renderError('name')}
          </div>

          <div className="mt-5">
            <label htmlFor="contact-email" className="font-semibold">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...fieldProps('email')}
            />
            {renderError('email')}
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="font-semibold">
              Message
            </label>
            <textarea
              rows={6}
              placeholder="Tell me about your project or question"
              {...fieldProps('message')}
            />
            {renderError('message')}
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSend aria-hidden="true" />
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          <div role="status" aria-live="polite" className="mt-5">
            {status === 'sent' && (
              <p className="flex items-start gap-2 text-signal-dark">
                <FiCheckCircle aria-hidden="true" className="mt-1 shrink-0" />
                Message sent. Thank you, I will reply soon.
              </p>
            )}
            {status === 'mailto' && (
              <p className="flex items-start gap-2 text-signal-dark">
                <FiCheckCircle aria-hidden="true" className="mt-1 shrink-0" />
                Your email app should now open with your message ready to send. If it does not,
                write to {personal.email}.
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-start gap-2 text-red-700 dark:text-red-400">
                <FiAlertCircle aria-hidden="true" className="mt-1 shrink-0" />
                The message could not be sent. Check your connection and try again, or email{' '}
                {personal.email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
