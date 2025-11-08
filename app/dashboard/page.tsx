"use client";

import React from "react";
import {
  FileText,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Activity,
  ArrowUpRight,
} from "lucide-react";

const metrics = [
  {
    title: "Documents indexed",
    value: "128",
    change: "+12 new this week",
    icon: FileText,
  },
  {
    title: "Active conversations",
    value: "42",
    change: "7 pending follow-ups",
    icon: MessageCircle,
  },
  {
    title: "Guardrails passes",
    value: "99.3%",
    change: "No escalations in 14 days",
    icon: ShieldCheck,
  },
];

const quickActions = [
  {
    title: "Launch a new copilot",
    description: "Duplicate templates and customize tone, sourcing, and guardrails.",
    cta: "Create copilot",
  },
  {
    title: "Share latest insights",
    description: "Generate a weekly digest for stakeholders in one click.",
    cta: "Generate digest",
  },
];

const activityFeed = [
  {
    label: "Conversation resolved",
    detail: "Q2 compliance audit questions answered with 3 citations.",
    time: "8 min ago",
  },
  {
    label: "Document synced",
    detail: "Updated onboarding handbook ingested from Google Drive.",
    time: "1 hr ago",
  },
  {
    label: "Copilot tweak",
    detail: "Legal assistant prompt refined with new fallback escalation.",
    time: "Yesterday",
  },
];

const DashboardHome = () => {
  return (
    <div className="space-y-10 text-slate-200">
      <section className="grid gap-6 lg:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.title}
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl"
          >
            <div className="absolute -top-12 right-0 h-28 w-28 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-200">
                <metric.icon size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{metric.title}</p>
                <p className="text-3xl font-semibold text-white">{metric.value}</p>
              </div>
            </div>
            <p className="mt-5 text-xs text-emerald-200/80">{metric.change}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">Pipeline pulse</p>
              <h2 className="text-2xl font-semibold text-white">Retrieval quality score</h2>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
              97.6%
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Avg. response time", value: "1.8s" },
              { label: "Context window usage", value: "82%" },
              { label: "Citation coverage", value: "94%" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm shadow-inner shadow-black/20"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                <p className="mt-3 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 shadow-inner shadow-black/20">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Activity size={18} className="text-emerald-200" />
              Your retrieval score is holding steady. Consider syncing the new compliance archive to maintain coverage.
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">Latest activity</p>
                <h2 className="mt-1 text-lg font-semibold text-white">Pipeline events</h2>
              </div>
              <button className="inline-flex items-center gap-2 text-xs font-medium text-emerald-200 transition hover:text-emerald-100">
                View log
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="mt-6 space-y-4 text-sm">
              {activityFeed.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 shadow-inner shadow-black/20">
                  <p className="font-medium text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.detail}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-slate-500">{item.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">Quick actions</p>
            <div className="mt-4 space-y-4">
              {quickActions.map((action) => (
                <div
                  key={action.title}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm shadow-inner shadow-black/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{action.title}</p>
                      <p className="text-xs text-slate-400">{action.description}</p>
                    </div>
                    <Sparkles size={16} className="text-emerald-200" />
                  </div>
                  <button className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200 transition hover:text-emerald-100">
                    {action.cta}
                    <ArrowUpRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardHome;
