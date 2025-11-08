"use client";

import { CheckCircle } from "lucide-react";
import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"; // adjust path as needed
import { plans } from "@/constants/subscriptionplans";


const SubscriptionPage = () => {
  return (
    <TooltipProvider>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 text-slate-200">
        <div className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 text-center shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
          <h1 className="text-3xl font-semibold text-white">Choose Your Plan</h1>
          <p className="mt-2 text-sm text-slate-300">
            Unlock advanced retrieval, analytics, and collaboration features to scale Personal Doc Chatbot across teams.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex h-full flex-col justify-between rounded-[32px] border p-6 shadow-lg transition backdrop-blur-xl ${
                plan.name === "Pro"
                  ? "border-emerald-400/60 bg-gradient-to-br from-emerald-500/15 via-slate-950/70 to-cyan-500/10 shadow-emerald-500/20"
                  : "border-white/10 bg-white/5 shadow-emerald-500/10"
              }`}
            >
              {plan.mostPopular && (
                <div className="absolute -top-3 right-4 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-950 shadow-lg shadow-emerald-500/40">
                  Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">{plan.name}</h2>
                  <p className="text-3xl font-bold text-emerald-200">{plan.price}</p>
                </div>

                <ul className="space-y-3 text-sm text-slate-300">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-300" />
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-help">{feature.label}</span>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs text-xs">{feature.hint}</TooltipContent>
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={plan.disabled}
                className={`mt-6 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  plan.disabled
                    ? "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500"
                    : "bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default SubscriptionPage;
