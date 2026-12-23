import { useState } from "react"
import { profile } from "../data.js"

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = "Enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter an email address like name@example.com."
  if (values.message.trim().length < 10) errors.message = "Write at least 10 characters."
  return errors
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setOpened(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = fields.find((f) => found[f.name])
    if (first) {
      e.currentTarget.elements[first.name].focus()
      return
    }
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <section id="contact" className="band bg-lime">
      <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h2>Contact</h2>
        <p className="mt-6 max-w-prose text-lg">
          The form opens your email app with the message filled in. You can also write to me directly.
        </p>
        <ul className="mt-4">
          <li>
            <a className="inline-block break-all py-2 font-semibold underline hover:text-violet" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a className="inline-block py-2 font-semibold underline hover:text-violet" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          {profile.linkedin && (
            <li>
              <a className="inline-block py-2 font-semibold underline hover:text-violet" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
        </ul>
      </div>

      <form noValidate onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-6 sm:p-8">
        {fields.map(({ name, label, ...rest }) => {
          const Field = name === "message" ? "textarea" : "input"
          return (
            <div key={name}>
              <label htmlFor={name} className="text-sm font-semibold">
                {label}
              </label>
              <Field
                id={name}
                name={name}
                {...rest}
                rows={name === "message" ? 5 : undefined}
                className="field"
                value={values[name]}
                onChange={change}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
              />
              {errors[name] && (
                <p id={`${name}-error`} className="mt-2 text-sm text-red-700">
                  {errors[name]}
                </p>
              )}
            </div>
          )
        })}
        <button type="submit" className="btn-dark w-full">
          Open in email app
        </button>
        <p role="status" className="text-sm">
          {opened && "Finish sending the message in your email app. If nothing opened, use the address on this page."}
        </p>
      </form>
      </div>
    </section>
  )
}
