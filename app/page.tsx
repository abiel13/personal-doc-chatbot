'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { redirect } from 'next/navigation'

const features = [
  {
    title: 'Upload Anything',
    description:
      'Sync knowledge from PDFs, Word docs, slides, wikis, and cloud drives. Everything lives in your private PDC Vault with zero retention.',
    icon: '📁',
  },
  {
    title: 'Chat With Precision',
    description:
      'PDC orchestrates retrieval-augmented generation to answer questions with citations, context, and tone you define.',
    icon: '💬',
  },
  {
    title: 'Train Trusted Agents',
    description:
      'Spin up branded copilots in minutes. Design guardrails, escalation paths, and memory to match your workflows.',
    icon: '🤖',
  },
  {
    title: 'Ship Across Channels',
    description:
      'Embed your personal chatbot in web, Slack, MS Teams, Intercom, or custom apps with a single API and shared analytics.',
    icon: '🚀',
  },
]

const steps = [
  {
    label: '1. Connect sources',
    detail: 'Secure OAuth and automatic sync for cloud drives, knowledge bases, CRMs, and personal folders.',
  },
  {
    label: '2. Curate intelligence',
    detail: 'Chunk, tag, and version your documents with vector search tuned for personal knowledge and team workflows.',
  },
  {
    label: '3. Launch copilots',
    detail: 'Deploy conversational assistants with custom prompts, tones, and escalation logic.',
  },
  {
    label: '4. Measure outcomes',
    detail: 'Track resolution rate, satisfaction, and content gaps with actionable insights.',
  },
]

const highlights = [
  'SOC 2 Type II, GDPR-ready encryption and access controls',
  'Generative answers grounded in cited passages with fallback to original docs',
  'Fine-grained roles, SSO, and audit trails for compliance teams',
  'SDKs and webhooks to automate document ingestion and keep personal knowledge fresh',
]

const testimonials = [
  {
    quote:
      'PDC turned thousands of support articles into an AI teammate that resolves 68% of requests without human handoff.',
    author: 'Lena Ortiz · Director of Support, Atlas Cloud',
  },
  {
    quote:
      'Our legal team finally trusts an AI assistant. Every answer references the exact clause and revision history we need.',
    author: 'Greg Shaw · General Counsel, Mosaic Finance',
  },
]

let isGsapRegistered = false

const PersonalDocChatbotLanding = () => {
  const pageRef = useRef<HTMLDivElement | null>(null)
  const { user: clerkUser } = useUser()

  if (clerkUser?.id) {
    redirect('/dashboard')
  }

  useEffect(() => {
    if (!isGsapRegistered) {
      gsap.registerPlugin(ScrollTrigger)
      isGsapRegistered = true
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-animate="hero"] .animate-item', {
        y: 48,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.2,
      })

      const cards = gsap.utils.toArray<HTMLElement>('[data-animate="card"]')
      cards.forEach((card: HTMLElement, index: number) => {
        gsap.from(card, {
          y: 48,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          delay: index * 0.05,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        })
      })

      const fadeSections = gsap.utils.toArray<HTMLElement>('[data-animate="fade-up"]')
      fadeSections.forEach((section: HTMLElement) => {
        gsap.from(section, {
          y: 60,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      const staggerItems = gsap.utils.toArray<HTMLElement>('[data-animate="stagger"] .stagger-item')
      staggerItems.forEach((item: HTMLElement) => {
        gsap.from(item, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
        <div className="absolute top-96 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-emerald-400/10 blur-[100px]" />
      </div>

      <header className="relative z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-lg shadow-emerald-500/30">
              <span className="text-lg font-semibold text-slate-950">PDC</span>
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">Personal Doc Chatbot</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Private Knowledge Copilot</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
            <a href="#features" className="transition hover:text-emerald-300">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-emerald-300">
              How it works
            </a>
            <a href="#solutions" className="transition hover:text-emerald-300">
              Solutions
            </a>
            <a href="#testimonials" className="transition hover:text-emerald-300">
              Customers
            </a>
            <a href="#cta" className="transition hover:text-emerald-300">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href={'/sign-in'} className="rounded-full px-5 py-2 text-sm font-medium text-slate-200 transition hover:text-emerald-300">
              Sign in
            </Link>
            <Link href={'/sign-up'} className="rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:shadow-emerald-400/60">
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-10 md:flex-row md:items-center">
          <div data-animate="hero" className="flex-1 space-y-8">
            <span className="animate-item inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
              Retrieval-Augmented Intelligence
            </span>
            <h1 className="animate-item text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              Turn your personal documents into a conversational intelligence layer.
            </h1>
            <p className="animate-item max-w-xl text-lg text-slate-300">
              Personal Doc Chatbot (PDC) transforms messy knowledge bases, project docs, and private archives into a secure copilot.
              Upload your content, define the guardrails, and let AI deliver trusted answers, summaries, and workflows in seconds.
            </p>
            <div className="animate-item flex flex-wrap items-center gap-4">
              <Link href={'/sign-up'} className="rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/40 transition hover:shadow-emerald-400/60">
                Start free trial
              </Link>
              <Link href={'/sign-in'} className="rounded-full border border-emerald-500/40 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:border-emerald-400 hover:text-emerald-100">
                Login
              </Link>
              <p className="text-xs text-slate-400">14-day trial • No credit card • SOC2 Type II</p>
            </div>
            <div className="animate-item grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:grid-cols-3">
              <div>
                <p className="text-3xl font-semibold text-white">4.7x</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">Faster answers</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">99.9%</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">Answer accuracy</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">120+</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">Integrations</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl bg-emerald-400/10 blur-3xl" />
              <div className="absolute -right-8 bottom-0 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl shadow-emerald-500/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">Live Preview</p>
                    <p className="text-xs text-slate-400">Document-grounded conversation</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-200">Real time</span>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="space-y-3 rounded-2xl bg-slate-950/60 p-4 shadow-inner shadow-black/20">
                    <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">You</p>
                    <p className="text-sm text-slate-200">
                      Which policy governs our customer data retention in the EU and what are the key clauses?
                    </p>
                  </div>
                  <div className="space-y-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-inner shadow-black/20">
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">PDC Copilot</p>
                    <p className="text-sm text-slate-200">
                      The EU retention policy is defined in <span className="text-emerald-200">DataVault-Policy-v12.pdf</span>,
                      section 3.2. Customer data is retained for 18 months with early deletion available on DPA request. For
                      cross-border transfers see clauses 4.1–4.3 referencing SCC 2024 updates.
                    </p>
                    <div className="flex flex-wrap gap-2 text-[10px] text-emerald-200">
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1">View sources</span>
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1">Schedule summary</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative mx-auto max-w-6xl px-6 pb-24">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">Platform Pillars</p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Everything you need to trust RAG at scale.</h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              From ingestion to response generation, PDC wraps retrieval-augmented generation in enterprise-grade security,
              observability, and workflow automation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2" data-animate="stagger">
            {features.map((feature) => (
              <div
                key={feature.title}
                data-animate="card"
                className="stagger-item group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-lg shadow-emerald-500/10 transition duration-300 hover:-translate-y-1 hover:shadow-emerald-400/30"
              >
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl transition duration-300 group-hover:bg-emerald-400/20" />
                <span className="text-4xl">{feature.icon}</span>
                <h3 className="mt-6 text-2xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="workflow" className="relative mx-auto max-w-6xl px-6 pb-24" data-animate="fade-up">
          <div className="rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-12 shadow-2xl shadow-emerald-500/10">
            <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
              <div className="space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Workflow</p>
                <h2 className="text-3xl font-semibold text-white md:text-4xl">Your documents, orchestrated end-to-end.</h2>
                <p className="text-sm text-slate-300">
                  PDC automates ingestion, chunking, and retrieval so you can focus on delivered outcomes—not babysitting
                  pipelines. Curate rules once and deploy across every channel in minutes.
                </p>
                <div className="space-y-6">
                  {steps.map((step) => (
                    <div key={step.label} className="flex gap-4">
                      <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-200">
                        {step.label.split('.')[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{step.label}</p>
                        <p className="text-sm text-slate-300">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner shadow-black/20">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">Why teams switch</p>
                <div className="space-y-3 text-sm text-slate-300">
                  {highlights.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-1 text-emerald-300">●</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="solutions"
          className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 md:flex-row md:items-center md:gap-20"
          data-animate="fade-up"
        >
          <div className="flex-1 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">Solutions</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Built for support, sales, legal, and knowledge ops.</h2>
            <p className="text-sm text-slate-300">
              Personalize copilots for every team with guardrails and workflows they trust. Share insights across departments while
              keeping sensitive records contained.
            </p>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10">
                <p className="text-sm font-semibold text-white">Customer Support</p>
                <p className="mt-2 text-sm text-slate-300">
                  Resolve tickets instantly with suggested replies, auto-generated updates, and macros tied to your latest policies.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10">
                <p className="text-sm font-semibold text-white">Revenue Teams</p>
                <p className="mt-2 text-sm text-slate-300">
                  Equip reps with battle cards, contract context, and follow-up drafts sourced from the newest enablement content.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10">
                <p className="text-sm font-semibold text-white">Legal & Compliance</p>
                <p className="mt-2 text-sm text-slate-300">
                  Search clause libraries, summarize risks, and enforce review approvals with complete audit trails.
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-emerald-500/20">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Integrations</p>
              <p className="mt-3 text-sm text-slate-300">
                Seamlessly connect Notion, Confluence, SharePoint, Salesforce, Zendesk, Google Drive, OneDrive, and more. Our API and
                webhook toolkit adapts to your data estate so knowledge is always current.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {['Slack', 'Teams', 'Zendesk', 'Notion', 'Confluence', 'Salesforce'].map((logo) => (
                  <div
                    key={logo}
                    className="flex items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-6 text-sm font-semibold text-slate-200"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="relative mx-auto max-w-6xl px-6 pb-24" data-animate="fade-up">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">Loved by teams</p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Why modern teams switch to PDC.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-lg shadow-emerald-500/10"
              >
                <p className="text-lg text-slate-100">“{testimonial.quote}”</p>
                <p className="mt-6 text-xs uppercase tracking-[0.3em] text-emerald-200">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="cta" className="relative mx-auto max-w-6xl px-6 pb-24" data-animate="fade-up">
          <div className="overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-emerald-500 via-emerald-400 to-cyan-500 p-[1px] shadow-2xl shadow-emerald-500/40">
            <div className="rounded-[38px] bg-slate-950 px-10 py-12 md:px-16 md:py-16">
              <div className="flex flex-col items-center gap-6 text-center md:gap-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
                  Ready to launch
                </span>
                <h2 className="text-3xl font-semibold text-white md:text-4xl">Start building your document copilot today.</h2>
                <p className="max-w-2xl text-sm text-slate-300">
                  Create a workspace in minutes, sync your knowledge base, and invite teammates to collaborate. Our sandbox includes
                  API credits, guided templates, and live support.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href={'/sign-up'} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50">
                    Create account
                  </Link>
                  <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60">
                    Talk to sales
                  </button>
                </div>
                <p className="text-xs text-slate-400">Have an account? <Link className="text-emerald-200 underline-offset-4 hover:underline" href="/sign-in">Sign in</Link></p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-slate-400">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 font-semibold">
                PDC
              </div>
              <p className="font-semibold text-white">Personal Doc Chatbot</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em]">
              <span>Privacy</span>
              <span>Security</span>
              <span>Roadmap</span>
              <span>Changelog</span>
              <span>Status</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} Personal Doc Chatbot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default PersonalDocChatbotLanding