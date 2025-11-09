'use client'
import { UserButton } from "@clerk/nextjs";
import { Sparkles, Search, Plus } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const hideHeader =
    pathname?.startsWith('/dashboard/documents/') &&
    !pathname.endsWith('/upload') &&
    pathname.split('/').length === 4;

  if (hideHeader) {
    return null;
  }
  return (
    <header className="px-5 pt-6 md:px-10">
      <div className="flex flex-col gap-5 rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 shadow-lg shadow-emerald-500/10 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:px-8 md:py-5">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-emerald-200">
            <Sparkles size={12} />
            Workspace
          </span>
          <div>
            <h1 className="text-xl font-semibold text-white md:text-2xl">Personal Doc Command Center</h1>
            <p className="text-sm text-slate-300">
              Manage documents, run conversations, and monitor your PDC copilots in one place.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3 md:w-[480px] md:flex-row md:items-center md:justify-end">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search docs, threads, or actions…"
              className="w-full rounded-full border border-white/10 bg-slate-950/60 py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>
          <div className="flex items-center justify-end gap-3">
            <button className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/60 hover:text-emerald-200">
              Activity
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50">
              <Plus size={16} />
              New Upload
            </button>
            <div className="rounded-full border border-white/15 bg-slate-950/70 p-1.5">
              <UserButton appearance={{ elements: { avatarBox: { width: 32, height: 32 } } }} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
