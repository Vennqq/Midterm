import { useState } from "react"

const links = [
  ["About", "#about"],
  ["CvSU", "#cvsu"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Progress", "#progress"],
  ["Contact", "#contact"],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#top" className="py-2 font-display text-lg font-bold">
          Vennfolio
        </a>
        <button
          type="button"
          className="btn-light md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} w-full pt-2 md:block md:w-auto md:pt-0`}
        >
          <ul className="flex flex-col md:flex-row md:gap-6">
            {links.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-medium hover:text-violet"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
