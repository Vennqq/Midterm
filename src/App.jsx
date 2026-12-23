import Header from "./components/Header.jsx"
import Hero from "./components/Hero.jsx"
import Projects from "./components/Projects.jsx"
import Contact from "./components/Contact.jsx"
import { about, cvsu, education, facts, learning, profile, skills } from "./data.js"

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />

        <section id="about" className="band">
          <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2>About me</h2>
              <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-ink/80">
                {about.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
            <dl className="self-end border-t border-ink/20">
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-ink/20 py-4 sm:grid-cols-3">
                  <dt className="text-ink/70">{label}</dt>
                  <dd className="font-medium sm:col-span-2">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Projects />

        <section id="learning" className="band">
          <div className="wrap">
            <h2>What each lab taught me</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {learning.map(([lab, project, lesson]) => (
                <li key={lab} className="border-t-4 border-violet pt-4">
                  <p className="text-sm text-ink/70">{lab}</p>
                  <h3 className="mt-1 text-xl">{project}</h3>
                  <p className="mt-2 text-ink/80">{lesson}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="cvsu" className="band bg-ink text-white">
          <div className="wrap">
            <h2>CvSU vision and mission</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="text-xl text-lime">Vision</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/90">{cvsu.vision}</p>
              </div>
              <div>
                <h3 className="text-xl text-lime">Mission</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/90">{cvsu.mission}</p>
              </div>
            </div>
            <a className="link mt-8 inline-block py-2 focus-visible:outline-lime" href={cvsu.source} target="_blank" rel="noreferrer">
              Read more on the CvSU website
            </a>
          </div>
        </section>

        <section id="education" className="band">
          <div className="wrap grid gap-14 md:grid-cols-2 md:gap-16">
            <div>
              <h2>Education</h2>
              <ul className="mt-8 border-t border-ink/20">
                {education.map((e) => (
                  <li key={e.title} className="border-b border-ink/20 py-5">
                    <h3 className="text-xl">{e.title}</h3>
                    <p className="mt-1 text-ink/80">{e.place}</p>
                    <p className="mt-1 text-sm text-ink/70">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Skills</h2>
              <dl className="mt-8 border-t border-ink/20">
                {skills.map(([group, items]) => (
                  <div key={group} className="border-b border-ink/20 py-5">
                    <dt className="text-sm text-ink/70">{group}</dt>
                    <dd className="mt-1 font-display text-xl font-medium leading-relaxed">{items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="bg-ink py-8 text-sm text-white/80">
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <p>
            {profile.name}, {new Date().getFullYear()}
          </p>
          <a href="#top" className="link py-2 focus-visible:outline-lime">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  )
}
