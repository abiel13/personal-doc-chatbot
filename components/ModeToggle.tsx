"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <div className="mt-auto w-full flex items-center justify-center">
      <div className="relative inline-flex items-center bg-[#e4defb] dark:bg-[#2d2c3c] rounded-lg p-1">
        <button
          onClick={() => setTheme("light")}
          className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
            theme === "light"
              ? "bg-white text-black shadow"
              : "text-gray-500 hover:text-white"
          }`}
        >
          <Sun className="w-4 h-4 inline mr-1" />
          Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
            theme === "dark"
              ? "bg-[#4b3ca8] text-white shadow"
              : "text-gray-500 hover:text-white"
          }`}
        >
          <Moon className="w-4 h-4 inline mr-1" />
          Dark
        </button>
      </div>
    </div>
  );
}
