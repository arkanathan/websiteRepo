"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Mail, ArrowUpRight, Menu, X } from "lucide-react"

import { ModeProvider, useMode } from "@/components/mode-context"
import { useKonamiCode } from "@/hooks/use-konami-code"
import DepartureDashboard from "@/components/departure/dashboard"
import CommandGateway from "@/components/command-gateway"
import Footer from "@/components/footer"
import { TIMELINE } from "@/lib/data"

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "profile", label: "Profile" },
  { id: "work", label: "Selected Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
]

const CAPABILITIES = [
  {
    code: "CAP-01",
    title: "Defensive Strategy",
    summary:
      "Proactive threat hunting, intelligence mapping, and SecOps architecture designed to detect adversary movement early.",
    items: ["Threat Hunting", "SOCRadar CTI", "XDR / SIEM"],
  },
  {
    code: "CAP-02",
    title: "Governance & Risk",
    summary:
      "Translating regulatory frameworks into operational controls so compliance accelerates enterprise delivery.",
    items: ["ISO/IEC 27001:2022", "GRC & ISMS", "IT Audit"],
  },
  {
    code: "CAP-03",
    title: "AI Engineering",
    summary:
      "Explainable neural systems and automated pipelines built for high-stakes financial and security environments.",
    items: ["Graph Neural Networks", "SHAP / LIME xAI", "ML Ops"],
  },
]

const CASE_STUDIES = [
  {
    id: "CASE-01",
    tag: "Technical Architecture · GNN + xAI",
    title: "AWANG-AI",
    image: "/images/ojk-forum.jpg",
    imageAlt: "Nathan Dava presenting AWANG-AI at the OJK Innovation Paper Competition forum",
    summary:
      "Three-phase ensemble Graph Neural Network framework paired with SHAP & LIME explainability for auditable anti-money laundering detection.",
    metrics: [
      { label: "Detection Precision (OJK PoC)", value: "92%", highlight: true },
      { label: "False Positives (vs. rule-based)", value: "<5%", highlight: false },
    ],
    stack: ["GNN", "Explainable AI", "RegTech"],
  },
  {
    id: "CASE-02",
    tag: "National Recognition · OJK 2025",
    title: "OJK Innovation Paper",
    image: "/images/ojk-speaker.jpg",
    imageAlt: "Nathan Dava speaking at the OJK Innovation Paper Competition Inspirational Story session",
    summary:
      "Awarded 2nd Place nationally at OJK Innovation Paper Competition and invited to deliver the Inspirational Story session in Bali (Aug 2025).",
    metrics: [
      { label: "National Standing (OJK 2025)", value: "2nd Place", highlight: false },
      { label: "Executive Forum (Bali)", value: "Aug 2025", highlight: false },
    ],
    stack: ["Financial RegTech", "Policy Pitch", "AML"],
  },
  {
    id: "CASE-03",
    tag: "Student Speaker · TEDx 2026",
    title: "TEDxTelkom University",
    image: "/images/tedx-stage.jpg",
    imageAlt: "Nathan Dava delivering his talk on stage at TEDxTelkom University",
    summary:
      "Challenging metric-driven comparison and performative success in tech culture: \"Kita lebih dari 'metrik', kita manusia — fewer performances, real presence.\"",
    metrics: [
      { label: "Role (Telkom University)", value: "Speaker", highlight: false },
      { label: "Core Thesis (2026 Talk)", value: "Human > Metric", highlight: false },
    ],
    stack: ["Public Speaking", "Social Infrastructure", "Human-Centered Tech"],
  },
]

const MACAN_PRINCIPLES = [
  {
    step: "01",
    title: "Passive Discovery",
    detail: "Zero-friction context gathering. Map the terrain and constraints before proposing a single control.",
  },
  {
    step: "02",
    title: "Adaptive Logic",
    detail: "Objections and anomalies are data points. Recalibrate architecture against real operational evidence.",
  },
  {
    step: "03",
    title: "Precision Strike",
    detail: "Risk-prioritized, evidence-backed execution with no redundant tooling or decorative complexity.",
  },
  {
    step: "04",
    title: "Recursive Optimization",
    detail: "Security is a continuous loop—tune detection, governance, and models as adversaries evolve.",
  },
]

const FIELD_NOTES = [
  {
    context: "Presales Intern · PT. Alfa Siber Teknologi",
    note: "Replaced intuition-led proposals with SOCRadar & Stellar Cyber intelligence, lifting technical PoC conversion.",
  },
  {
    context: "Jr Product Solution · Media Telekomunikasi Mandiri",
    note: "Bridging SD-WAN, SASE, and MDR architectures with concrete enterprise risk and latency requirements.",
  },
  {
    context: "Lead Researcher · AWANG-AI",
    note: "Turned complex financial transaction graphs into regulator-ready risk explanations using GNN + SHAP/LIME.",
  },
]

function PortfolioContent() {
  const { isRetroMode, setRetroMode } = useMode()
  const { triggered, setTriggered } = useKonamiCode()
  const [activeSection, setActiveSection] = useState("overview")
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    if (triggered) {
      setRetroMode(true)
      setTriggered(false)
    }
  }, [triggered, setRetroMode, setTriggered])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el) {
          const { offsetTop, offsetHeight } = el
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setNavOpen(false)
  }

  if (isRetroMode) {
    return <DepartureDashboard onClose={() => setRetroMode(false)} />
  }

  return (
    <div className="min-h-screen bg-[#16181D] text-[#ECECEA]">
      <CommandGateway />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#ECECEA]/12 bg-[#16181D]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => scrollToSection("overview")}
            className="flex items-center gap-3 text-left"
          >
            <span className="font-serif text-xl tracking-tight text-[#ECECEA]">
              Nathan Dava
            </span>
            <span className="hidden text-xs text-[#A4A8B0] sm:inline">
              / Security &amp; AI Architect
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#7EA8E6]/12 text-[#7EA8E6]"
                      : "text-[#A4A8B0] hover:text-[#ECECEA]"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => setNavOpen(!navOpen)}
            className="rounded-[6px] border border-[#ECECEA]/12 p-2 text-[#ECECEA] md:hidden"
            aria-label="Toggle navigation"
          >
            {navOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {navOpen && (
          <div className="border-t border-[#ECECEA]/12 bg-[#16181D] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-[6px] px-3 py-2 text-left text-sm ${
                    activeSection === item.id
                      ? "bg-[#7EA8E6]/12 text-[#7EA8E6]"
                      : "text-[#A4A8B0]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="overview" className="border-b border-[#ECECEA]/12 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 inline-flex items-center gap-2.5 text-xs text-[#8CC1B0]">
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#8CC1B0]" aria-hidden="true" />
            <span>Open for strategic collaboration · Jakarta, ID</span>
          </div>

          <h1 className="max-w-4xl font-serif text-4xl leading-[1.08] tracking-tight text-[#ECECEA] sm:text-5xl md:text-6xl">
            Turning cyber risk and AI complexity into measurable enterprise resilience.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A4A8B0] md:text-lg">
            Nathan Dava Arkananta — Presales Security (PSI Development Program, Packet Systems
            Indonesia), Management Trainee &amp; Scholarship Awardee bridging defensive engineering,
            governance, and AI architecture.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:nathandava20@gmail.com"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#7EA8E6] px-5 py-3 text-sm font-medium text-[#16181D] transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Send Transmission
            </a>
            <a
              href="https://linkedin.com/in/nathandava"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#ECECEA]/15 px-5 py-3 text-sm font-medium text-[#ECECEA] transition-colors hover:border-[#ECECEA]/35"
            >
              LinkedIn Profile
              <ArrowUpRight className="h-4 w-4 text-[#A4A8B0]" />
            </a>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
                Core Capabilities
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
                Three disciplines bridge technical depth and executive strategy.
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="flex flex-col justify-between rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-7"
              >
                <div>
                  <span className="font-mono text-xs text-[#A4A8B0]">{cap.code}</span>
                  <h3 className="mt-3 font-serif text-2xl text-[#ECECEA]">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A4A8B0]">{cap.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#ECECEA]/10 pt-5">
                  {cap.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-[4px] border border-[#ECECEA]/12 px-2.5 py-1 font-mono text-xs text-[#ECECEA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile */}
      <section id="profile" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[320px_1fr] lg:items-start">
          <div className="rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10">
              <Image
                src="/images/profile-whatsapp.jpg"
                alt="Nathan Dava Arkananta"
                fill
                className="object-cover object-center"
              />
            </div>
            <div className="mt-4 space-y-2 border-t border-[#ECECEA]/10 pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[#A4A8B0]">Current</span>
                <span className="text-right text-[#ECECEA]">Presales Security (PSI DP)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#A4A8B0]">Program</span>
                <span className="text-right text-[#8CC1B0]">MT &amp; Scholarship Awardee</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">Profile</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
              Architecting systems that hunt the signal in the noise.
            </h2>

            <div className="mt-6 space-y-4 border-l-2 border-[#ECECEA]/20 pl-5 text-base leading-relaxed text-[#A4A8B0]">
              <p>
                Operating at the convergence of{" "}
                <span className="text-[#ECECEA]">Business Strategy</span>,{" "}
                <span className="text-[#ECECEA]">Technical Innovation</span>, and{" "}
                <span className="text-[#ECECEA]">Cyber Resilience</span>.
              </p>
              <p>
                Guided by the <span className="text-[#ECECEA]">Macan Philosophy</span>: Silent
                Observation, Adaptive Strategy, and Decisive Execution. From boardroom solution
                pitching to deploying explainable neural networks, the objective is consistent—turn
                security from a cost center into a measurable competitive advantage.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Base of Operations</div>
                <div className="mt-1 font-mono text-sm text-[#ECECEA]">Jakarta, ID</div>
              </div>
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Core Arsenal</div>
                <div className="mt-1 font-mono text-sm text-[#ECECEA]">Python · PyTorch · Cloud</div>
              </div>
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Strategic Focus</div>
                <div className="mt-1 font-mono text-sm text-[#ECECEA]">Presales &amp; Architecture</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Selected Work &amp; Speaking
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
              AI research, national regulatory recognition, and human-centered speaking.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-6"
              >
                <div>
                  <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-[#A4A8B0]">
                    <span className="font-mono">{project.id}</span>
                    <span>{project.tag}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl text-[#ECECEA]">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A4A8B0]">{project.summary}</p>
                </div>

                <div className="mt-6">
                  <div className="grid grid-cols-2 gap-4 border-y border-[#ECECEA]/10 py-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div
                          className={`font-serif text-2xl ${
                            metric.highlight ? "text-[#7EA8E6]" : "text-[#ECECEA]"
                          }`}
                        >
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#A4A8B0]">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[4px] border border-[#ECECEA]/10 px-2 py-0.5 font-mono text-xs text-[#A4A8B0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Protocol & Experience */}
      <section id="experience" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          {/* Left: Macan Protocol */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Operating Principles
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA]">
              Silent observation before decisive execution.
            </h2>

            <div className="mt-8 divide-y divide-[#ECECEA]/12 border-y border-[#ECECEA]/12">
              {MACAN_PRINCIPLES.map((item) => (
                <div key={item.step} className="grid grid-cols-[40px_1fr] gap-4 py-5">
                  <span className="font-mono text-xs text-[#A4A8B0]">{item.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#ECECEA]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#A4A8B0]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
                Field Notes
              </p>
              {FIELD_NOTES.map((entry) => (
                <div
                  key={entry.context}
                  className="rounded-[6px] border border-[#ECECEA]/10 bg-[#1C1F26] p-4"
                >
                  <div className="text-xs font-medium text-[#ECECEA]">{entry.context}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A4A8B0]">{entry.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Experience &amp; Milestones
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA]">
              Track record across threat intelligence, research, and presales.
            </h2>

            <div className="mt-8 rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10">
                <Image
                  src="/images/psi-program.jpg"
                  alt="Nathan Dava presenting during the Packet Systems Indonesia Development Program"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#ECECEA]">
                  Presales Security — PSI Development Program
                </span>
                <span className="text-[#8CC1B0]">Oct 2026 – Present</span>
              </div>
              <p className="mt-1 text-xs text-[#A4A8B0]">
                Management Trainee &amp; Packet Systems Scholarship Awardee · PT Packet Systems
                Indonesia (Logicalis)
              </p>
            </div>

            <div className="mt-6 divide-y divide-[#ECECEA]/12 border-y border-[#ECECEA]/12">
              {TIMELINE.map((item, idx) => (
                <div key={`${item.role}-${idx}`} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-[#ECECEA]">{item.role}</h3>
                    <span className="text-xs text-[#A4A8B0]">{item.year}</span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#ECECEA]/80">{item.company}</div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A4A8B0]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">Contact</p>
          <h2 className="mt-2 max-w-2xl font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
            Open channel for security architecture, AI systems, and strategic presales.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:nathandava20@gmail.com"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#7EA8E6] px-5 py-3 text-sm font-medium text-[#16181D] transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              nathandava20@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/nathandava"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#ECECEA]/15 px-5 py-3 text-sm font-medium text-[#ECECEA] transition-colors hover:border-[#ECECEA]/35"
            >
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4 text-[#A4A8B0]" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function Portfolio() {
  return (
    <ModeProvider>
      <PortfolioContent />
    </ModeProvider>
  )
}
