export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-bold text-white">
            M
          </span>
          <span className="font-medium text-slate-200">MMT</span>
        </div>
        <p>© {new Date().getFullYear()} MMT. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#waitlist" className="transition-colors hover:text-white">
            Waitlist
          </a>
        </div>
      </div>
    </footer>
  )
}
