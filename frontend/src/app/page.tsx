import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Layers,
  MapPin,
  Quote,
  Server,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Navbar } from "@/components/Navbar";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { fetchPortfolioData } from "@/lib/api";

// export const dynamic = "force-dynamic";
export const dynamic = "force-static";

const SERVICE_ICONS: Record<string, typeof Server> = {
  "backend-api": Server,
  "python-automation": Cpu,
  "web-scraping": Database,
};

export default async function HomePage() {
  const {
    profile,
    services,
    expertise,
    projects,
    experience,
    testimonials,
    source,
  } = await fetchPortfolioData();

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] ambient-obsidian relative">
      <div className="pointer-events-none fixed inset-0 hairline-grid opacity-60" aria-hidden="true" />
      <Navbar brand={profile.brand} />

      <main className="relative max-w-6xl mx-auto px-6 py-16 sm:py-20 space-y-28">
        {/* Hero Section */}
        <section className="space-y-8 pt-2 border-b border-white/[0.08] pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              {profile.brand} · {profile.tagline}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#111113] px-3.5 py-1.5 font-mono text-xs text-[#D4D4D8]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.availability}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] max-w-5xl">
            {/* I build software that{" "} */}
            I engineer peoples to build {" "}
            <span className="font-serif italic font-normal text-[#E5A93C]">
              {/* gets work done. */}
              thier business solutions through Automation.
            </span>
          </h1>

          <p className="text-[#A1A1AA] text-lg sm:text-xl leading-relaxed max-w-3xl">
            {profile.subheadline}
          </p>

          <div className="flex flex-wrap gap-2">
            {profile.positioning_tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.08] bg-[#111113] px-3.5 py-1 font-mono text-xs text-[#D4D4D8]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F4F4F5] text-[#09090B] font-semibold text-sm hover:bg-[#E5A93C] transition-colors"
            >
              Discuss a Project / Opportunity
              <ArrowRight className="w-4 h-4" />
            </Link>

            {profile.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/[0.1] bg-[#111113] text-[#F4F4F5] hover:border-[#E5A93C]/50 hover:text-[#E5A93C] transition-colors text-sm"
              >
                {social.platform}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-mono text-[#71717A]">
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#111113]/60 px-4 py-3">
              <MapPin className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#111113]/60 px-4 py-3">
              <span className="text-[#E5A93C]">★</span>
              <span>Client rating: {profile.fiverr_rating_reported}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#111113]/60 px-4 py-3">
              <span>API status</span>
              <span className="text-[#D4D4D8]">
                {source === "backend" ? "FastAPI Live" : "Static Fallback"}
              </span>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
                01 / About
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Engineering with{" "}
                <span className="font-serif italic font-normal text-[#E5A93C]">
                  curiosity and ownership.
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {profile.about_paragraphs.map((paragraph, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 space-y-3 hover:border-white/20 transition-colors"
              >
                <span className="font-mono text-[11px] text-[#71717A]">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              02 / Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              How I Help{" "}
              <span className="font-serif italic font-normal text-[#E5A93C]">
                Teams &amp; Clients
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Code2;
              return (
                <article
                  key={service.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-[#E5A93C]/40 transition-colors"
                >
                  <div className="space-y-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/10 border border-[#E5A93C]/25 flex items-center justify-center text-[#E5A93C]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/[0.08]">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="text-xs font-mono text-[#D4D4D8] flex items-center gap-2.5"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#E5A93C]" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Technical Expertise Section */}
        <section id="expertise" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              03 / Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Tools &amp;{" "}
              <span className="font-serif italic font-normal text-[#E5A93C]">
                Technologies
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {expertise.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 space-y-4 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F4F5]">
                  <Layers className="w-4 h-4 text-[#E5A93C]" />
                  <span>{group.category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#D4D4D8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects / Case Studies Section */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              04 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Systems, Dispatching &amp;{" "}
              <span className="font-serif italic font-normal text-[#E5A93C]">
                Automation Case Studies
              </span>
            </h2>
          </div>

          <ProjectShowcase projects={projects} />
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              05 / Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Engineering &amp;{" "}
              <span className="font-serif italic font-normal text-[#E5A93C]">
                Teaching Background
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((item) => (
              <article
                key={`${item.organization}-${item.role}`}
                className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-7 space-y-3 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#E5A93C] font-medium">
                      {item.organization}
                    </p>
                  </div>
                  <Briefcase className="w-5 h-5 text-[#71717A] shrink-0" />
                </div>
                <p className="font-mono text-xs text-[#A1A1AA]">{item.mode}</p>
                <p className="text-sm text-[#D4D4D8] leading-relaxed">
                  {item.description}
                </p>
                <p className="font-mono text-[11px] text-[#71717A] pt-1">
                  {item.period_status}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Client Feedback Section */}
        <section id="testimonials" className="scroll-mt-24 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
                06 / Client Feedback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                What{" "}
                <span className="font-serif italic font-normal text-[#E5A93C]">
                  Clients Say
                </span>
              </h2>
            </div>
            <p className="font-mono text-xs text-[#71717A]">
              Feedback across logistics, automation &amp; backend deliveries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <article
                key={item.client_handle}
                className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 flex flex-col justify-between space-y-5 hover:border-[#E5A93C]/30 transition-colors"
              >
                <div className="space-y-3.5">
                  <Quote className="w-5 h-5 text-[#E5A93C]" />
                  <p className="text-sm sm:text-base text-[#F4F4F5] leading-relaxed">
                    &ldquo;{item.excerpt}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-mono font-semibold text-[#E4E4E7]">
                      @{item.client_handle}
                    </p>
                    <p className="text-[#71717A]">
                      {item.role_or_context ? `${item.role_or_context} · ` : ""}
                      {item.country}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
              07 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Discuss a{" "}
              <span className="font-serif italic font-normal text-[#E5A93C]">
                Project or Opportunity
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
              Send an inquiry directly through the FastAPI backend, or fall back to your email
              client if the local API server is offline.
            </p>
          </div>

          <ContactForm recipientEmail={profile.email} />
        </section>
      </main>

      <footer className="relative border-t border-white/[0.08] mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#71717A]">
          <span className="font-mono">
            {profile.brand} · {profile.name}
          </span>
          <span>{profile.primary_role}</span>
        </div>
      </footer>
    </div>
  );
}
