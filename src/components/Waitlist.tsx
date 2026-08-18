import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'error' | 'success'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!emailPattern.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('success')
  }

  return (
    <section id="waitlist" className="px-6 py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/20 via-white/[0.03] to-cyan-600/10 p-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Join the MMT waitlist
        </h2>
        <p className="mx-auto mt-3 max-w-md text-slate-300">
          Be the first to deploy on MMT. We&apos;ll send an invite the moment a
          spot opens up — no spam, ever.
        </p>

        {status === 'success' ? (
          <div
            role="status"
            className="mx-auto mt-8 flex max-w-md items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4 text-left text-emerald-200"
          >
            <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" fill="currentColor">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.2-4-4L8.2 10.8l2.6 2.6 5-5L17.2 9l-6.4 7.2Z" />
            </svg>
            <span className="min-w-0 font-medium">
              You&apos;re on the list! Check{' '}
              <span className="break-all">{email}</span> for a confirmation.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status === 'error') setStatus('idle')
              }}
              placeholder="you@company.com"
              className="w-full rounded-full border border-white/15 bg-[#05070f]/60 px-5 py-3 text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition-transform hover:scale-105"
            >
              Notify me
            </button>
          </form>
        )}

        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm text-rose-300">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  )
}
