const projects = [
  {
    title: "Malakha AI",
    description:
      "Agentic AI which predicts possible hospital cases in future by analyzing different datasets and recommends the precautions to be taken.",
    tech: ["LangGraph", "Flask", "HTML"],
    href: "https://github.com/sreeragm3/mumbai_hack",
  },
  {
    title: "Idornator",
    description:
      "Pentesting tool for finding IDOR & BAC vulnerabilities in web applications. Used LLM for vulnerability detection which makes it more efficient and faster.",
    tech: ["Flask", "LLM", "Tailwind"],
    href: "https://github.com/sreeragm3/IDORnator",
  },
  {
    title: "Thistle",
    description:
      "a mobile app for bridging the app between social media apps & utility apps like OLX, BookMyShow and ConfirmTKT.",
    tech: ["Flutter", "Firebase"],
    href: "https://github.com/sreeragm3/thistle",
  },
  {
    title: "'MY MESS' Web application",
    description:
      "A mess management application which can be implemented as software as a service in cloud.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    href: "https://github.com/sreeragm333/MyMess-RDBMS-Mini-Project",
  },
  {
    title: "AR treasure hunt game",
    description:
      "A web-based AR treasure hunt game that can be played on a smartphone with internet access, where users explore the real world to find AR treasures.",
    tech: ["AR.js", "HTML", "Javascript"],
    href: "https://github.com/Dhishna-IT/AR-Frontend",
  },
  {
    title: "SeriniScape",
    description:
      "Combatting Stress and Overwhelm: Provides an immersive, multi-sensory VR experience designed to alleviate stress and promote relaxation, offering users a serene escape from daily pressures.",
    tech: ["Unity", "Blender"],
    href: "https://devfolio.co/projects/serenescape-764e",
  },
];

const skills = {
  engineering: [
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "LangGraph",
    "AWS",
  ],
  design: ["Blender", "Davinci resolve", "Figma", "After effects"],
  tools: ["Git & GitHub", "Docker", "Postman", "Linux"],
};

import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">
            Sreerag M
          </span>
          <nav className="flex gap-6 text-xs font-medium text-zinc-400">
            <a href="#about" className="hover:text-zinc-100 transition-colors">
              About
            </a>
            <a
              href="#projects"
              className="hover:text-zinc-100 transition-colors"
            >
              Projects
            </a>
            <a href="#skills" className="hover:text-zinc-100 transition-colors">
              Skills
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-100 transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-24 px-6 pb-24 pt-16 md:pt-24">
        {/* Hero */}
        <section
          id="hero"
          className="grid items-center gap-10 md:grid-cols-[minmax(0,3.25fr)_minmax(0,2.75fr)]"
        >
          <div className="space-y-7">
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-zinc-500">
              Imagine · Build · Evolve
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              I&apos;m Sreerag,{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                an engineer and artist.
              </span>
            </h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-zinc-400 sm:text-base">
            Evolving day by day, getting better and better.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2 text-xs font-medium text-black transition hover:-translate-y-0.5 hover:bg-white/90"
              >
                View projects
                <span className="inline-block transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-zinc-700 px-5 py-2 text-xs font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-zinc-900/60"
              >
                Let&apos;s connect
              </a>
            </div>
          </div>

          <div className="relative hidden h-80 items-center justify-center md:flex">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-fuchsia-500/25 via-sky-500/15 to-emerald-500/25 blur-3xl" />
            <div className="relative flex flex-col items-center gap-4">
              <div className="relative h-44 w-44 overflow-hidden rounded-full border border-zinc-600/80 bg-zinc-900/80 shadow-[0_24px_70px_rgba(0,0,0,1)]">
                <Image
                  src="/sreerag_illustration_white.png"
                  alt="Portrait of Sreerag"
                  fill
                  className="object-cover"
                  sizes="176px"
                  priority
                />
              </div>
              <div className="space-y-1 text-center text-xs text-zinc-400 sm:text-sm">
                <p className="font-medium text-zinc-100">
                  Sreerag · Developer & Artist
                </p>
                <p className="max-w-xs text-zinc-400">
                "A jack of all trades is a master of none, but oftentimes better than a master of one".
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-24 space-y-4 rounded-3xl border border-zinc-800/80 bg-zinc-950/60 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.7)] md:p-8"
        >
          <h2 className="text-sm font-semibold tracking-wide text-zinc-200">
            About
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          For some, I'm the quiet introvert. For others, the loud memer.
Some enjoy jamming with me over music, others know me as the video editor.
    Some collaborate with me on tech, while others join me in video games.
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Somewhere within this chaos, I’m still figuring out who I really am, or maybe that person is simply someone you can rely on when there’s a problem to solve.
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          I'm Sreerag, and this is a small showcase of my work.
          </p>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold tracking-wide text-zinc-200">
              Projects
            </h2>
            {/* <span className="text-xs text-zinc-500">
              Selected work – more on request
            </span> */}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-4 transition duration-300 group-hover:-translate-y-1 group-hover:border-zinc-500/80 group-hover:bg-zinc-900/80 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-zinc-900/80 px-2 py-0.5 text-[10px] font-medium text-zinc-300 ring-1 ring-zinc-700/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-24 rounded-3xl border border-zinc-800/80 bg-zinc-950/60 p-6 md:p-8"
        >
          <h2 className="text-sm font-semibold tracking-wide text-zinc-200">
            Skills
          </h2>
          <p className="mt-2 text-xs text-zinc-500">
            A blend of engineering, design, and tooling.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Engineering
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {skills.engineering.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-[3px] w-[3px] rounded-full bg-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Design & Art
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {skills.design.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-[3px] w-[3px] rounded-full bg-fuchsia-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Tools
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {skills.tools.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-[3px] w-[3px] rounded-full bg-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-zinc-950/80 via-zinc-950/90 to-black p-6 md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wide text-zinc-200">
                Contact
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Feel like connecting with me? Say hello.
              </p>
            </div>
            <div className="space-y-2 text-sm text-zinc-300">
              <a
                href="https://www.linkedin.com/in/sreerag-m3"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-100 transition hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-900/80"
              >
                Say hello
                <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ✶
                </span>
              </a>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-zinc-500">
                
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
