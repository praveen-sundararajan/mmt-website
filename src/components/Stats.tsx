import { stats } from '../data'

export default function Stats() {
  return (
    <section id="metrics" className="px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-10">
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="bg-gradient-to-r from-brand-300 to-cyan-300 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
