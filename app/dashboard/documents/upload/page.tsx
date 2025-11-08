"use client";

import React, { useState } from "react";
import { Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";


const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (
      file &&
      ![
        "application/pdf",
        "text/plain",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ].includes(file.type)
    ) {
      setError("Only PDF, TXT, and DOCX files are allowed.");
      setSelectedFile(null);
      return;
    }

    setError(null);
    setSelectedFile(file || null);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError("Please select a file.");
      return;
    }

    alert(`Uploading: ${selectedFile.name}`);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 text-slate-200">
      <div className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h1 className="text-2xl font-semibold text-white">Upload Document</h1>
        <p className="text-sm text-slate-300">
          PDC encrypts every file, chunks it for semantic retrieval, and keeps permissions synced with your workspace.
        </p>
      </div>

      <div className="rounded-[32px] border border-dashed border-emerald-400/40 bg-white/5 p-8 text-center shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <label
          htmlFor="file-upload"
          className="flex cursor-pointer flex-col items-center gap-3 text-sm text-slate-300"
        >
          <Upload className="text-emerald-200" size={40} />
          <span className="text-base font-semibold text-white">
            Click to browse or drag and drop
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-emerald-200">PDF · TXT · DOCX</span>
          <input
            id="file-upload"
            type="file"
            accept=".pdf, .txt, .docx"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {selectedFile && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-xs text-slate-200 shadow-inner shadow-black/20">
            <FileText className="text-emerald-200" size={16} />
            <span className="font-medium">{selectedFile.name}</span>
          </div>
        )}
      </div>

      {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">{error}</p>}

      <Button
        onClick={handleUpload}
        className="rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50"
      >
        Upload Document
      </Button>
    </div>
  );
};

export default UploadPage;
