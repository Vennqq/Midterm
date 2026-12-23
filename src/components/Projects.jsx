import { useEffect, useRef, useState } from "react"
import { projects } from "../data.js"

const categories = ["All", ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  const [filter, setFilter] = useState("All")
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (selected) dialog.current.showModal()
  }, [selected])

  const shown = projects.filter((p) => filter === "All" || p.category === filter)

  return (
    <section id="projects" className="band bg-white">
      <div className="wrap">
      <h2>Projects</h2>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={filter === c ? "btn bg-ink text-white" : "btn-light"}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((p) => (
          <li
            key={p.id}
            className="flex flex-col"
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              width="960"
              height="640"
              className="aspect-[3/2] w-full rounded-2xl border border-ink/15 object-cover object-top"
            />
            <div className="flex flex-1 flex-col pt-5">
              <h3 className="text-2xl">{p.title}</h3>
              <p className="mt-1 text-sm text-ink/70">
                {p.course}
                {p.role && `. My role: ${p.role}`}
              </p>
              <p className="mt-3 max-w-prose text-ink/80">{p.summary}</p>
              <p className="mb-5 mt-3 text-sm font-medium">{p.tools.join(", ")}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  className="btn-dark"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open project: ${p.title} (new tab)`}
                >
                  Open project
                </a>
                <button
                  type="button"
                  className="btn-light"
                  aria-label={`View details of ${p.title}`}
                  onClick={() => setSelected(p)}
                >
                  View details
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 text-ink"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <h3 id="project-title" className="text-2xl">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-ink/70">
              {selected.course}
              {selected.role && `. My role: ${selected.role}`}
            </p>
            <p className="mt-4 text-ink/80">{selected.details}</p>
            <h4 className="mt-6 font-semibold">What it does</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-ink/80 marker:text-violet">
              {selected.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <span className="font-semibold">Built with:</span> {selected.tools.join(", ")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-dark" href={selected.link} target="_blank" rel="noreferrer">
                Open project
              </a>
              <a className="btn-light" href={selected.code} target="_blank" rel="noreferrer">
                View code
              </a>
              <button type="button" className="btn-light" onClick={() => dialog.current.close()}>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
      </div>
    </section>
  )
}
