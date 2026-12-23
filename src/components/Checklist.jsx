import { useEffect, useState } from "react"
import { checklist } from "../data.js"

const KEY = "vennfolio-checklist"

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter((item) => checklist.includes(item)) : []
  } catch {
    return []
  }
}

export default function Checklist() {
  const [done, setDone] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done))
    } catch {
      // Storage can be blocked; the checklist still works for this visit.
    }
  }, [done])

  const toggle = (item) =>
    setDone((d) => (d.includes(item) ? d.filter((i) => i !== item) : [...d, item]))

  return (
    <section id="progress" className="py-16">
      <h2 className="text-3xl">Progress checklist</h2>
      <p className="mt-3 text-ink/80">Your ticks are saved in this browser.</p>
      <div className="card mt-6">
        <p aria-live="polite" className="font-semibold">
          {done.length} of {checklist.length} done
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div
            className="h-full bg-violet transition-[width]"
            style={{ width: `${(done.length / checklist.length) * 100}%` }}
          />
        </div>
        <ul className="mt-4">
          {checklist.map((item) => (
            <li key={item}>
              <label className="flex cursor-pointer items-center gap-3 py-3">
                <input
                  type="checkbox"
                  className="h-5 w-5 shrink-0 accent-violet"
                  checked={done.includes(item)}
                  onChange={() => toggle(item)}
                />
                <span className={done.includes(item) ? "text-ink/70 line-through" : ""}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
