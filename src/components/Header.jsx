import { useState } from "react"

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Labs", "#learning"],
  ["CvSU", "#cvsu"],
  ["Education", "#education"],
  ["Contact", "#contact"],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between py-2">
        <a href="#top" className="py-2 font-display text-lg font-bold">
          Vennfolio
        </a>
        <button
          type="button"
          className="btn-light lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} w-full pt-2 lg:block lg:w-auto lg:pt-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-7">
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
