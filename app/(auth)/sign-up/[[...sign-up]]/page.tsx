import { SignUp } from "@clerk/nextjs";

const appearance = {
  layout: {
    socialButtonsPlacement: "bottom" as const,
    logoPlacement: "none" as const,
  },
  variables: {
    colorBackground: "rgba(15, 23, 42, 0.8)",
    colorInputBackground: "rgba(15, 23, 42, 0.6)",
    colorInputBorder: "rgba(148, 163, 184, 0.4)",
    colorPrimary: "#34d399",
    colorText: "#e2e8f0",
    borderRadius: "1.75rem",
    fontFamily: "Inter, sans-serif",
  },
  elements: {
    rootBox: {
      width: "100%",
      display: "flex",
      justifyContent: "center",
    },
    card: {
      width: "100%",
      maxWidth: "480px",
      background:
        "linear-gradient(145deg, rgba(15, 23, 42, 0.85), rgba(17, 24, 39, 0.92))",
      border: "1px solid rgba(148, 163, 184, 0.18)",
      borderRadius: "28px",
      boxShadow: "0 36px 90px rgba(16, 185, 129, 0.18)",
      padding: "48px 44px",
    },
    headerTitle: {
      color: "#ffffff",
      fontSize: "1.9rem",
      fontWeight: 600,
    },
    headerSubtitle: {
      color: "rgba(226, 232, 240, 0.7)",
      fontSize: "0.95rem",
    },
    formFieldLabel: {
      color: "rgba(226, 232, 240, 0.85)",
      fontSize: "0.85rem",
    },
    formFieldInput: {
      backgroundColor: "rgba(15, 23, 42, 0.55)",
      borderRadius: "16px",
      border: "1px solid rgba(148, 163, 184, 0.35)",
      color: "#f8fafc",
      fontSize: "0.95rem",
      padding: "14px 16px",
    },
    formFieldInput__focused: {
      border: "1px solid rgba(52, 211, 153, 0.6)",
      boxShadow: "0 0 0 4px rgba(16, 185, 129, 0.2)",
    },
    footer: {
      backgroundColor: "transparent",
      borderTop: "1px solid rgba(148, 163, 184, 0.15)",
      color: "rgba(148, 163, 184, 0.8)",
    },
    formButtonPrimary: {
      background:
        "linear-gradient(135deg, rgba(110, 231, 183, 1), rgba(34, 211, 238, 1))",
      color: "#0f172a",
      border: "none",
      borderRadius: "9999px",
      fontWeight: 600,
      fontSize: "0.95rem",
      padding: "14px 16px",
      boxShadow: "0 18px 40px rgba(16, 185, 129, 0.35)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    formButtonPrimary__hover: {
      transform: "translateY(-2px)",
      boxShadow: "0 22px 55px rgba(20, 184, 166, 0.45)",
    },
    identityPreview: {
      backgroundColor: "rgba(15, 23, 42, 0.6)",
      border: "1px solid rgba(148, 163, 184, 0.2)",
      borderRadius: "18px",
    },
    alert: {
      backgroundColor: "rgba(248, 113, 113, 0.08)",
      border: "1px solid rgba(248, 113, 113, 0.25)",
      color: "rgba(248, 113, 113, 0.9)",
      borderRadius: "16px",
    },
    socialButtonsIconButton: {
      borderRadius: "16px",
      border: "1px solid rgba(148, 163, 184, 0.25)",
      background: "rgba(15, 23, 42, 0.45)",
      color: "#f8fafc",
    },
    dividerLine: {
      backgroundColor: "rgba(148, 163, 184, 0.25)",
    },
    dividerText: {
      color: "rgba(148, 163, 184, 0.7)",
    },
  },
};

export default function Page() {
  return (
    <div className="relative flex w-full max-w-6xl flex-col gap-12 rounded-[44px] border border-white/10 bg-slate-900/60 p-10 text-white shadow-2xl shadow-emerald-500/15 backdrop-blur-xl md:flex-row md:items-center md:gap-20 md:p-14 lg:gap-24 lg:p-16">
      <div className="flex-1 space-y-7 md:space-y-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
          Create your workspace
        </span>
        <h1 className="max-w-xl text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-[2.7rem]">
          Build a private Personal Doc Chatbot in minutes.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-[0.95rem]">
          Import documents, set up retrieval rules, and invite collaborators. PDC keeps every answer grounded in your
          knowledge while respecting permissions and compliance.
        </p>
        <div className="grid gap-3 text-xs text-slate-400 md:max-w-lg md:text-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
              01
            </span>
            <p>Sync from docs, drives, and wikis with automated ingestion.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
              02
            </span>
            <p>Design your copilot’s tone, citation style, and guardrails.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
              03
            </span>
            <p>Launch across Slack, Teams, web widgets, or the PDC dashboard.</p>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <SignUp appearance={appearance} redirectUrl="/dashboard" afterSignInUrl="/dashboard" afterSignUpUrl="/dashboard" />
      </div>
    </div>
  );
}

