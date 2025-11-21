export default function Home() {
  const navigation = ["Expertise", "Projects", "Process", "Testimonials", "Contact"];
  const services = [
    {
      title: "Digital Product Strategy",
      description:
        "Research-backed roadmaps that align your product vision with measurable business outcomes.",
      deliverables: ["Opportunity analysis", "Product vision workshops", "North star metrics"],
    },
    {
      title: "Experience Design Systems",
      description:
        "Scalable design systems that accelerate teams while keeping multi-platform experiences cohesive.",
      deliverables: ["Design foundations", "Component libraries", "Governance playbooks"],
    },
    {
      title: "Immersive Prototyping",
      description:
        "High-fidelity prototypes that communicate intent clearly, unlock stakeholder buy-in, and de-risk build.",
      deliverables: ["Narrative flows", "Interactive demos", "Developer-ready documentation"],
    },
  ];

  const projects = [
    {
      name: "Aurora AI Platform",
      description:
        "Scaled a cross-device analytics platform for an AI observability startup, increasing product adoption by 38%.",
      capabilities: ["Enterprise UX", "Design system architecture", "Usage analytics"],
    },
    {
      name: "Lumen Health OS",
      description:
        "Reimagined clinician tooling with task-automation that reduced time-to-diagnosis and lifted NPS by 24 points.",
      capabilities: ["Workflow mapping", "Service design", "Prototyping"],
    },
    {
      name: "Relay Mobility",
      description:
        "Crafted the in-vehicle and companion app ecosystem for a next-gen EV brand launching across 12 markets.",
      capabilities: ["Multi-modal experience", "Scenario planning", "Beta program facilitation"],
    },
  ];

  const process = [
    {
      title: "Discover Clarity",
      summary:
        "Rapid immersion, stakeholder interviews, and product/market audits that reveal the friction worth solving.",
    },
    {
      title: "Design The Future State",
      summary:
        "Co-create future journeys, visualize value moments, and model the systems that unlock them.",
    },
    {
      title: "Prototype Evidence",
      summary:
        "Build evocative prototypes, test with real users, and iterate until the experience story is undeniable.",
    },
    {
      title: "Empower Delivery",
      summary:
        "Partner with engineering, craft implementation guides, and embed the rituals teams need to scale design.",
    },
  ];

  const testimonials = [
    {
      quote:
        "The most efficient path from fuzzy vision to product clarity. Their prototypes converted our executive team within days.",
      author: "Lara Chen",
      role: "VP Product, Fluxion Labs",
    },
    {
      quote:
        "Structured, evidence-based, and creatively fearless. They led workshops that unlocked cross-functional alignment in record time.",
      author: "Cam Parsons",
      role: "Director of Design, Relay Mobility",
    },
  ];

  const stats = [
    { label: "Product launches", value: "26" },
    { label: "Markets activated", value: "12" },
    { label: "Avg. NPS lift", value: "+21" },
    { label: "Years leading teams", value: "10" },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-[-240px] mx-auto h-[620px] w-[620px] rounded-full bg-gradient-to-br from-emerald-400/40 via-cyan-400/20 to-violet-500/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-64 right-[-180px] h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-indigo-500/30 via-sky-400/10 to-emerald-400/30 blur-3xl" />

      <header className="sticky top-0 z-30 border-b border-white/5 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg font-semibold text-emerald-300">
              MW
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Mantis Works
              </p>
              <p className="text-sm text-slate-200">Strategic Experience Design</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition-colors hover:text-emerald-300"
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden rounded-full bg-emerald-400/90 px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_20px_45px_-20px_rgba(16,185,129,0.8)] transition hover:bg-emerald-300 md:inline-flex"
          >
            Book A Working Session
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-32 pt-24 md:pt-32">
        <section className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
              Precision built digital experiences
            </p>
            <h1 className="text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
              Designer + systems thinker crafting the next generation of ambitious products.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              I help founders and product leaders translate vision into intuitive journeys that
              scale. From zero-to-one bets to enterprise modernization, Mantis Works brings clarity,
              conviction, and momentum to every release.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_22px_45px_-20px_rgba(255,255,255,0.9)] transition hover:bg-slate-200"
              >
                Explore Work
              </a>
              <a
                href="#expertise"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/80 hover:text-emerald-300/90"
              >
                View Capabilities
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-4 -inset-y-6 rounded-3xl bg-gradient-to-br from-white/10 via-emerald-500/10 to-violet-500/10 blur-2xl md:inset-x-8" />
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.06] p-8 shadow-[0_25px_65px_-35px_rgba(15,118,110,0.65)]">
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-sm">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <p className="text-4xl font-semibold text-white">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-10 space-y-4 text-sm text-slate-300">
                <p className="font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                  Featured Collaborations
                </p>
                <div className="grid grid-cols-2 gap-3 text-slate-200/80">
                  <span>MetaReality Labs</span>
                  <span>Adobe Future Labs</span>
                  <span>Relay Mobility</span>
                  <span>Fluxion Labs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                Expertise
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Strategy and craft for transformative product moments.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Every engagement blends systems thinking, facilitation, and hands-on prototyping to
              ensure teams can move fast without losing fidelity.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-emerald-300/50 hover:bg-white/[0.08]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-white/5 to-cyan-400/10" />
                </div>
                <div className="relative space-y-4">
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="text-sm leading-6 text-slate-300">{service.description}</p>
                  <ul className="space-y-2 text-xs font-medium uppercase tracking-[0.25em] text-slate-400">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                Selected Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Purpose-built experiences designed to accelerate growth.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              From early validation to global rollouts, these collaborations unlocked new value
              streams while raising the quality bar for customers and teams.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group flex h-full flex-col justify-between rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.08] via-slate-900/60 to-slate-950/80 p-8 transition hover:border-emerald-300/60 hover:shadow-[0_33px_85px_-35px_rgba(16,185,129,0.6)]"
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
                  <p className="text-sm leading-6 text-slate-300">{project.description}</p>
                </div>
                <div className="mt-8 space-y-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {project.capabilities.map((capability) => (
                    <p key={capability} className="rounded-full bg-white/[0.04] px-4 py-2">
                      {capability}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="grid gap-10 rounded-[48px] border border-white/10 bg-white/[0.05] p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                Process
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Trusted partner from discovery to scale.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-200">
              Engagements are tailored to your team&apos;s velocity. We plug into product, design,
              engineering, and leadership rituals to keep momentum tight.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="relative flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/70">
                    Step {index + 1}
                  </span>
                  <span className="text-sm text-slate-400">↗</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-6 text-slate-300">{step.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                Voices From Partners
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Alignment, velocity, and measurable outcomes.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Trusted by growth-stage founders, innovation labs, and enterprise transformation
              teams.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className="flex h-full flex-col justify-between rounded-[32px] border border-white/10 bg-white/[0.05] p-8"
              >
                <p className="text-lg font-medium text-white">“{testimonial.quote}”</p>
                <footer className="mt-8">
                  <p className="text-sm font-semibold text-emerald-300">{testimonial.author}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {testimonial.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden rounded-[48px] border border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 via-slate-900/80 to-slate-950 p-10"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-emerald-400/40 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                Let&apos;s co-create
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Book a working session to unlock clarity in your next product cycle.
              </h2>
              <p className="max-w-lg text-sm text-slate-200">
                Tell me about your next launch, redesign, or experiment. I&apos;ll respond within 48
                hours with thoughts, availability, and the right collaboration model.
              </p>
            </div>
            <div className="space-y-6 rounded-3xl border border-white/15 bg-white/10 p-6 text-sm text-slate-900 backdrop-blur">
              <form className="space-y-4 text-slate-900">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-700">
                    Name
                  </label>
                  <input
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-slate-900/20 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-white"
                    type="text"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-700">
                    Work email
                  </label>
                  <input
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-900/20 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-white"
                    type="email"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-700">
                    Project focus
                  </label>
                  <textarea
                    placeholder="Goals, timeline, and team context"
                    className="mt-2 h-28 w-full rounded-xl border border-slate-900/20 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Request Working Session
                </button>
              </form>
              <div className="text-xs uppercase tracking-[0.3em] text-slate-700/80">
                hello@mantis.works · San Francisco · Remote friendly
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-slate-950/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Mantis Works. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="https://www.linkedin.com" className="transition hover:text-emerald-300">
              LinkedIn
            </a>
            <a href="https://www.behance.net" className="transition hover:text-emerald-300">
              Behance
            </a>
            <a href="mailto:hello@mantis.works" className="transition hover:text-emerald-300">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
