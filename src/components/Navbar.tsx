const links = [
  { label: 'Features', href: '#features' },
  { label: 'Metrics', href: '#metrics' },
  { label: 'Join', href: '#waitlist' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#05070f]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 text-sm font-bold text-white">
            M
          </span>
          <span className="text-lg">MMT</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#waitlist"
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-transform hover:scale-105"
        >
          Get started
        </a>
      </nav>
    </header>
  )
}
