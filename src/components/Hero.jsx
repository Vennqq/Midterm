import { profile } from "../data.js"

export default function Hero() {
  return (
    <section className="overflow-hidden bg-lime">
      <div className="wrap grid items-center gap-12 pt-14 md:pt-20 lg:grid-cols-2 lg:pt-0">
        <div className="lg:py-28">
          <h1 className="text-5xl leading-none sm:text-6xl xl:text-7xl">{profile.name}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{profile.intro}</p>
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
        </div>
        <img
          src="/projects/tdlaz.png"
          alt="Dashboard of TDLAZ, a to-do app I worked on as UI Developer"
          width="1080"
          height="720"
          className="w-full rounded-t-2xl border-x-8 border-t-8 border-ink lg:w-[150%] lg:max-w-none lg:self-end lg:rounded-tr-none lg:border-r-0"
        />
      </div>
    </section>
  )
}
