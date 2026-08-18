export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-20 pb-24 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute top-40 right-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Now in public beta
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          Modern managed technology for teams that{' '}
          <span className="bg-gradient-to-r from-brand-300 to-cyan-300 bg-clip-text text-transparent">
            move fast
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          MMT is the deployment platform that turns your repository into a
          production-grade product. Preview every change, ship with confidence,
          and never babysit a release again.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="w-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3 text-center font-medium text-white shadow-lg shadow-brand-900/40 transition-transform hover:scale-105 sm:w-auto"
          >
            Join the waitlist
          </a>
          <a
            href="#features"
            className="w-full rounded-full border border-white/15 px-6 py-3 text-center font-medium text-slate-200 transition-colors hover:bg-white/5 sm:w-auto"
          >
            Explore features
          </a>
        </div>
      </div>
    </section>
  )
}
