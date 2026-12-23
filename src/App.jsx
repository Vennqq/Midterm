import Header from "./components/Header.jsx"
import Projects from "./components/Projects.jsx"
import Checklist from "./components/Checklist.jsx"
import Contact from "./components/Contact.jsx"
import { about, cvsu, education, profile, skills } from "./data.js"

export default function App() {
  return (
    <div id="top">
      <Header />
      <main className="mx-auto max-w-5xl divide-y divide-line px-5">
        <section className="py-20 md:py-28">
          <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl md:text-6xl">
            Hi, I'm <span className="box-decoration-clone bg-lime px-2">{profile.name}</span>
          </h1>
          <p className="mt-6 text-lg text-ink/80">
            {profile.role} at {profile.school}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-dark">
              See my projects
            </a>
            <a href="#contact" className="btn-light">
              Contact me
            </a>
            {profile.cv && (
              <a href={profile.cv} download className="btn-light">
                Download CV
              </a>
            )}
          </div>
        </section>

        <section id="about" className="py-16">
          <h2 className="text-3xl">About me</h2>
          <div className="mt-4 max-w-prose space-y-4 text-lg text-ink/80">
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <section id="cvsu" className="py-16">
          <h2 className="text-3xl">CvSU vision and mission</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl">Vision</h3>
              <p className="mt-2 text-ink/80">{cvsu.vision}</p>
            </div>
            <div>
              <h3 className="text-xl">Mission</h3>
              <p className="mt-2 text-ink/80">{cvsu.mission}</p>
            </div>
          </div>
          <p className="mt-6 text-sm">
            Summarized.{" "}
            <a className="font-semibold underline hover:text-violet" href={cvsu.source} target="_blank" rel="noreferrer">
              Read the official text on the CvSU website
            </a>
          </p>
        </section>

        <Projects />

        <section id="education" className="grid gap-10 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Education</h2>
            <ul className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.title}>
                  <h3 className="text-xl">{e.title}</h3>
                  <p className="mt-1 text-ink/80">{e.place}</p>
                  <p className="text-sm text-ink/70">{e.period}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Skills</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Checklist />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-ink/70">
        {profile.name}, {new Date().getFullYear()}
      </footer>
    </div>
  )
}
