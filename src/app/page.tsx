import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Consultation", href: "#consultation" },
];

const stats = [
  { value: "120+", label: "Curated residences" },
  { value: "18", label: "Years refining interiors" },
  { value: "4.9", label: "Client satisfaction rating" },
  { value: "12", label: "Boutique hospitality projects" },
];

const services = [
  {
    title: "Interior Architecture",
    description:
      "Space planning, structural alignment, and finish schedules that harmonize form with function.",
    details: ["Floor plans & elevations", "Lighting choreography", "Material palettes"],
  },
  {
    title: "Luxury Residential",
    description:
      "Signature residences tailored to daily rituals, heritage pieces, and the artistry of everyday life.",
    details: ["Heirloom curation", "Custom millwork", "Sensory layering"],
  },
  {
    title: "Boutique Hospitality",
    description:
      "Distinct atmospheres for hotels and lounges that immerse guests in refined storytelling.",
    details: ["Concept narratives", "Guest journey mapping", "Turnkey styling"],
  },
  {
    title: "Styling & Art Direction",
    description:
      "Final styling, art procurement, and seasonal refreshes to preserve the studio’s signature cohesion.",
    details: ["Art advisory", "Seasonal rotations", "Editorial staging"],
  },
];

const portfolio = [
  {
    name: "Aurum Penthouse",
    location: "Tribeca, New York",
    image:
      "https://images.unsplash.com/photo-1616594039964-c2c2b4d0c95d?auto=format&fit=crop&w=1100&q=80",
    tags: ["Residential", "Tailored Millwork", "Art Collection"],
  },
  {
    name: "Maison Lumen",
    location: "West Village Townhouse",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=80",
    tags: ["Historic", "Lighting Narrative", "Parisian Influence"],
  },
  {
    name: "The Ember Lounge",
    location: "Lisbon Boutique Hotel",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1100&q=80",
    tags: ["Hospitality", "Material Alchemy", "Immersive Mood"],
  },
];

const testimonials = [
  {
    quote:
      "Atelier Aurelia translated our family stories into a home that feels timeless and deeply personal. Every surface invites you to linger.",
    author: "Elena Marquez",
    role: "Private Residence, Madrid",
  },
  {
    quote:
      "Their ability to choreograph light, color, and texture is unmatched. Guests talk about the ambiance before they mention the cocktails.",
    author: "Sofia Van Heusen",
    role: "Owner, The Ember Lounge",
  },
  {
    quote:
      "From the initial concept narrative to the final stem of greenery, the team guided us with sensitivity and remarkable precision.",
    author: "Noah Turner",
    role: "Developer, Lumen Hospitality Group",
  },
];

const process = [
  {
    title: "Discovery Salon",
    description:
      "Immersive consultation exploring lifestyle, aspirations, and architectural potential through mood explorations.",
  },
  {
    title: "Narrative & Blueprint",
    description:
      "Concept storyboards, schematic planning, and 3D visualizations that capture flow, tone, and tactile experiences.",
  },
  {
    title: "Material Curation",
    description:
      "Finish libraries, bespoke furnishings, and artisan collaborations are refined until every detail is in harmony.",
  },
  {
    title: "Orchestration",
    description:
      "Project management, site direction, and final styling with layered art direction to unveil a synchronized space.",
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-accent-terracotta/15 blur-3xl" />
        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-accent-moss/15 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-accent-cream/60 blur-[120px]" />
      </div>

      <header className="relative z-10 px-6 pt-10 md:px-16">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-accent-cream/80 px-6 py-4 shadow-[0_20px_45px_-40px_rgba(0,0,0,0.45)] backdrop-blur">
          <span className="text-sm font-semibold tracking-[0.4em] uppercase text-muted">
            Atelier Aurelia
          </span>
          <div className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="#consultation"
            className="rounded-full bg-foreground px-6 py-2 text-sm font-medium text-background transition hover:bg-black"
          >
            Book Consultation
          </Link>
        </nav>
      </header>

      <main className="relative z-10 flex-1">
        <section id="home" className="px-6 pb-24 pt-16 md:px-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-8">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
                Interior Design Studio
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-foreground md:text-6xl">
                Where crafted details and quiet luxury compose living spaces that breathe.
              </h1>
              <p className="max-w-xl text-lg text-muted">
                Atelier Aurelia partners with discerning homeowners and boutique hoteliers to
                orchestrate atmospheres that balance soulful storytelling with architectural grace.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#portfolio"
                  className="rounded-full bg-accent-terracotta px-6 py-3 text-sm font-semibold text-white shadow-[0_20px_30px_-20px_rgba(192,106,67,0.7)] transition hover:bg-[#a35639]"
                >
                  View Signature Work
                </Link>
                <Link
                  href="#consultation"
                  className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-black/30 hover:bg-white/60"
                >
                  Request Discovery Salon
                </Link>
              </div>
              <dl className="grid max-w-xl grid-cols-2 gap-x-10 gap-y-6 pt-4 text-sm">
                {stats.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="text-3xl font-semibold text-foreground">{item.value}</dt>
                    <dd className="text-muted">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="group relative mx-auto w-full max-w-lg">
              <div className="absolute -left-8 -top-10 h-24 w-24 rounded-3xl border border-black/5 bg-white/90 shadow-[0_25px_60px_-40px_rgba(0,0,0,0.35)]" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] border border-black/5 bg-accent-cream shadow-[0_35px_80px_-60px_rgba(0,0,0,0.65)]">
                <Image
                  src="https://images.unsplash.com/photo-1616594039964-c2c2b4d0c95d?auto=format&fit=crop&w=1100&q=80"
                  alt="Refined interior with sculptural furnishings"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 28rem, (min-width: 768px) 24rem, 100vw"
                />
              </div>
              <div className="absolute -bottom-10 right-6 flex w-56 flex-col gap-2 rounded-3xl border border-black/5 bg-white/90 px-5 py-4 shadow-[0_25px_50px_-45px_rgba(0,0,0,0.55)]">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
                  Current Moodboard
                </p>
                <p className="text-sm text-foreground">
                  Sculpted oak, alabaster light, ember velvet, whispered greenery.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="px-6 py-24 md:px-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:gap-20">
            <div className="max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
                What We Shape
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
                Full-service interiors infused with narrative and nuance.
              </h2>
              <p className="mt-6 text-base text-muted">
                From architectural interventions to final styling, each commission is orchestrated
                with an obsession for balance, texture, and light.
              </p>
            </div>
            <div className="grid flex-1 gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="flex flex-col gap-4 rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-[0_20px_55px_-50px_rgba(0,0,0,0.6)] transition hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="text-sm text-muted">{service.description}</p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/70">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-accent-moss/70" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
                  Signature Portfolio
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-foreground md:text-4xl">
                  Artfully layered spaces tailored to each narrative.
                </h2>
              </div>
              <Link
                href="#consultation"
                className="self-start rounded-full border border-black/10 px-5 py-2 text-sm font-medium text-foreground transition hover:border-black/20 hover:bg-white/70"
              >
                Begin a project dialogue
              </Link>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {portfolio.map((project) => (
                <article
                  key={project.name}
                  className="group overflow-hidden rounded-[2.5rem] border border-black/5 bg-white/80 shadow-[0_30px_60px_-55px_rgba(0,0,0,0.65)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 20rem, 100vw"
                    />
                  </div>
                  <div className="flex flex-col gap-3 px-6 py-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                      <p className="text-sm text-muted">{project.location}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-accent-cream px-3 py-1 text-xs font-medium text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="px-6 py-24 md:px-16">
          <div className="mx-auto grid max-w-6xl gap-12 rounded-[3rem] border border-black/5 bg-white/70 px-8 py-12 shadow-[0_30px_80px_-65px_rgba(0,0,0,0.75)] md:grid-cols-[0.8fr_1fr] md:px-12 md:py-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
                The Atelier Process
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
                Intentional steps that protect vision while embracing discovery.
              </h2>
              <p className="mt-6 text-base text-muted">
                Each commission is guided by a dedicated design director who choreographs artisans,
                suppliers, and construction partners under a clear creative framework.
              </p>
            </div>
            <div className="grid gap-6">
              {process.map((step, index) => (
                <article
                  key={step.title}
                  className="flex gap-5 rounded-[2rem] border border-black/5 bg-accent-cream/60 p-6"
                >
                  <span className="mt-1 h-10 min-w-10 rounded-full bg-foreground/90 text-center text-base font-semibold leading-10 text-background">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl rounded-[3rem] border border-black/5 bg-accent-moss/10 px-10 py-14 shadow-[0_30px_80px_-60px_rgba(70,84,72,0.65)] md:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
              Words From Our Clients
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
              A collaborative journey grounded in trust and artistry.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.author}
                  className="flex h-full flex-col justify-between gap-6 rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-[0_25px_60px_-55px_rgba(0,0,0,0.65)]"
                >
                  <p className="text-base text-foreground/90">“{testimonial.quote}”</p>
                  <footer className="text-sm text-muted">
                    <span className="block font-semibold text-foreground">{testimonial.author}</span>
                    {testimonial.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="consultation" className="px-6 pb-28 md:px-16">
          <div className="mx-auto grid max-w-6xl gap-12 rounded-[3rem] border border-black/5 bg-white/80 px-10 py-14 shadow-[0_35px_85px_-60px_rgba(0,0,0,0.7)] md:grid-cols-[0.9fr_1fr] md:px-16 md:py-16">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
                Schedule A Discovery Salon
              </p>
              <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
                Let’s explore how we can translate your vision into a living story.
              </h2>
              <p className="text-base text-muted">
                Share your project details and our studio concierge will connect to arrange a
                consultation. We currently accept a limited number of projects each season.
              </p>
              <div className="space-y-3 text-sm text-muted">
                <div>
                  <span className="text-foreground">Studio:</span> 41 Crosby Street, Suite 4A, New
                  York
                </div>
                <div>
                  <span className="text-foreground">Email:</span>{" "}
                  <a href="mailto:hello@atelieraurelia.com" className="underline underline-offset-4">
                    hello@atelieraurelia.com
                  </a>
                </div>
                <div>
                  <span className="text-foreground">Phone:</span>{" "}
                  <a href="tel:+12125551234" className="underline underline-offset-4">
                    +1 (212) 555-1234
                  </a>
                </div>
              </div>
            </div>
            <form className="grid gap-5 text-sm">
              <div className="grid gap-2">
                <label htmlFor="name" className="font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Elena Marquez"
                  className="rounded-xl border border-black/10 bg-white/90 px-4 py-3 text-foreground outline-none transition focus:border-foreground"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="rounded-xl border border-black/10 bg-white/90 px-4 py-3 text-foreground outline-none transition focus:border-foreground"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="location" className="font-medium text-foreground">
                  Project location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Lisbon, Portugal"
                  className="rounded-xl border border-black/10 bg-white/90 px-4 py-3 text-foreground outline-none transition focus:border-foreground"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="timeline" className="font-medium text-foreground">
                  Desired timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  className="rounded-xl border border-black/10 bg-white/90 px-4 py-3 text-foreground outline-none transition focus:border-foreground"
                  defaultValue="Select"
                >
                  <option disabled>Select</option>
                  <option>0 - 3 months</option>
                  <option>3 - 6 months</option>
                  <option>6 - 12 months</option>
                  <option>12+ months</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="font-medium text-foreground">
                  Project overview
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Share your vision, architectural plans, or inspiration."
                  className="rounded-xl border border-black/10 bg-white/90 px-4 py-3 text-foreground outline-none transition focus:border-foreground"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-accent-moss px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3c4c3f]"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-6 pb-10 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-black/5 bg-accent-cream/80 px-8 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
              Atelier Aurelia
            </span>
            <p className="mt-2 text-sm text-muted">
              Crafted interiors for residences, hospitality, and editorial collaborations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="https://www.instagram.com"
              className="transition hover:text-foreground"
              aria-label="Instagram"
            >
              Instagram
            </Link>
            <Link
              href="https://www.pinterest.com"
              className="transition hover:text-foreground"
              aria-label="Pinterest"
            >
              Pinterest
            </Link>
            <Link
              href="https://www.linkedin.com"
              className="transition hover:text-foreground"
              aria-label="LinkedIn"
            >
              LinkedIn
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-xs text-muted">
          © {new Date().getFullYear()} Atelier Aurelia. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
