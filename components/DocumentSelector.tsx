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
    <div className="px-4 py-3 border-b dark:border-gray-700 flex items-center gap-3">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Context:
      </label>
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="text-sm px-3 py-1.5 rounded-lg border dark:bg-[#1c1c22] dark:text-white dark:border-gray-700"
      >
        {documents.map((doc, idx) => (
          <option key={idx} value={doc}>
            {doc}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DocumentSelector;
