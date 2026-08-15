const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101923]/95 backdrop-blur">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8"
      >
        <a
          href="#top"
          className="font-display text-2xl font-extrabold uppercase tracking-wider text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
          aria-label="Suprathik Vinayakula, back to top"
        >
          SV<span className="text-orange-400">.</span>
        </a>
        <ul className="flex max-w-full gap-1 overflow-x-auto py-1 text-sm text-slate-200 [scrollbar-width:none]">
          {navItems.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="block min-h-11 whitespace-nowrap rounded-full px-3 py-3 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
