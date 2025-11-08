"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ModeToggle";
import { Separator } from "@/components/ui/separator";

const SettingsPage = () => {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-7 text-slate-200">
      <div className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h1 className="text-2xl font-semibold text-white">Workspace Settings</h1>
        <p className="text-sm text-slate-300">
          Configure your profile, security, preferences, and subscription for the Personal Doc Chatbot workspace.
        </p>
      </div>

      <section className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h2 className="text-lg font-semibold text-white">Profile</h2>
        <p className="text-xs text-slate-400">Details sync with the avatars and signatures used across copilots.</p>
        <div className="mt-5 grid gap-4">
          <div>
            <Label className="text-xs uppercase tracking-[0.3em] text-emerald-200" htmlFor="name">
              Full Name
            </Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="mt-2 rounded-2xl border border-white/10 bg-slate-950/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-[0.3em] text-emerald-200" htmlFor="email">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="mt-2 rounded-2xl border border-white/10 bg-slate-950/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-[0.3em] text-emerald-200" htmlFor="avatar">
              Avatar URL
            </Label>
            <Input
              id="avatar"
              placeholder="https://..."
              className="mt-2 rounded-2xl border border-white/10 bg-slate-950/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
        </div>
        <Button className="mt-6 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-6 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50">
          Save changes
        </Button>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h2 className="text-lg font-semibold text-white">Account security</h2>
        <p className="text-xs text-slate-400">Update credentials and keep access locked down with PDC guardrails.</p>
        <div className="mt-5 grid gap-4">
          <div>
            <Label className="text-xs uppercase tracking-[0.3em] text-emerald-200" htmlFor="password">
              New Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter new password"
              className="mt-2 rounded-2xl border border-white/10 bg-slate-950/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-[0.3em] text-emerald-200" htmlFor="confirm-password">
              Confirm Password
            </Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Re-enter new password"
              className="mt-2 rounded-2xl border border-white/10 bg-slate-950/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
        </div>
        <Button className="mt-6 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3 text-xs font-semibold text-emerald-200 transition hover:border-emerald-400/60 hover:text-emerald-100">
          Update password
        </Button>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Preferences</h2>
            <p className="text-xs text-slate-400">Toggle dark mode for late-night reviews.</p>
          </div>
          <ModeToggle />
        </div>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h2 className="text-lg font-semibold text-white">Subscription</h2>
        <p className="text-xs text-slate-400">You&apos;re currently on the Pro plan. Track usage and billing here.</p>
        <Button className="mt-4 rounded-full border border-white/15 bg-slate-950/60 px-6 py-3 text-xs font-semibold text-emerald-200 transition hover:border-emerald-400/40 hover:text-emerald-100">
          Manage subscription
        </Button>
      </section>

      <Separator className="border-white/10" />

      <section className="rounded-[32px] border border-red-500/30 bg-red-500/10 px-6 py-6 shadow-lg shadow-red-500/20 backdrop-blur-xl">
        <h2 className="text-lg font-semibold text-red-200">Danger zone</h2>
        <p className="text-xs text-red-200/70">
          Permanently delete your account and all associated documents. This action cannot be undone.
        </p>
        <Button variant="destructive" className="mt-4 rounded-full px-6 py-3 text-xs font-semibold">
          Delete account
        </Button>
      </section>
    </div>
  );
};

export default SettingsPage;
