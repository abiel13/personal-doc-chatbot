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
      <div className="min-h-screen bg-[#f7f5ff] dark:bg-[#131218] p-8">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <h1 className="text-4xl font-bold text-[#4b3ca8] dark:text-white">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Upgrade to unlock powerful features and get the most out of your documents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl shadow-md border p-6 flex flex-col justify-between transition-all 
              ${
                plan.name === "Pro"
                  ? "bg-[#ebe9ff] dark:bg-[#28254a] border-[#b5aafc]"
                  : "bg-white dark:bg-[#1b1b26] border-gray-200 dark:border-gray-700"
              }`}
            >
              {/* Most Popular Badge */}
              {plan.mostPopular && (
                <div className="absolute -top-3 right-4 bg-[#4b3ca8] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                <h2 className="text-2xl font-semibold mb-2">{plan.name}</h2>
                <p className="text-3xl font-bold text-[#4b3ca8] dark:text-[#c2b8ff]">
                  {plan.price}
                </p>

                <ul className="mt-4 space-y-3 text-sm text-gray-700 dark:text-gray-300">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="text-green-600 dark:text-green-400 w-4 h-4" />
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-help">{feature.label}</span>
                        </TooltipTrigger>
                        <TooltipContent className="text-xs max-w-xs">
                          {feature.hint}
                        </TooltipContent>
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={plan.disabled}
                className={`mt-6 px-4 py-2 text-white rounded-lg font-medium transition-colors ${
                  plan.disabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#4b3ca8] hover:bg-[#3c2f89]"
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
