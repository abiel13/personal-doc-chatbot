"use client";
import React from "react";

const DocumentSelector = ({
  documents,
  selected,
  onSelect,
}: {
  documents: string[];
  selected: string;
  onSelect: (doc: string) => void;
}) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur-xl">
      <label className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
        Context
      </label>
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="w-fit min-w-[220px] rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
      >
        {documents.map((doc, idx) => (
          <option key={idx} value={doc} className="bg-slate-900 text-slate-200">
            {doc}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DocumentSelector;
