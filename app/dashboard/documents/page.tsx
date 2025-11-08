"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trash2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockDocuments = [
  {
    id: "1",
    title: "Resume 2025",
    type: "PDF",
    createdAt: "May 12, 2025",
  },
  {
    id: "2",
    title: "Budget Plan",
    type: "Excel",
    createdAt: "April 22, 2025",
  },
  {
    id: "3",
    title: "Meeting Notes",
    type: "Word Doc",
    createdAt: "March 18, 2025",
  },
];

const DocumentsPage = () => {
  const [documents, setDocuments] = useState(mockDocuments);

  const handleDelete = (id: string) => {
    const filtered = documents.filter((doc) => doc.id !== id);
    setDocuments(filtered);
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-white/10 bg-white/5 px-6 py-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <div>
          <h1 className="text-2xl font-semibold text-white">Document Library</h1>
          <p className="text-sm text-slate-300">
            Keep your sources synced and permissioned so every answer is grounded in the right knowledge.
          </p>
        </div>
        <Link href="/dashboard/documents/upload">
          <Button className="rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50">
            + Add Document
          </Button>
        </Link>
      </div>

      {documents.length === 0 ? (
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
          No documents yet. Upload your first file to start chatting with your knowledge base.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex h-full flex-col justify-between gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-200">
                  <FileText size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white">{doc.title}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{doc.type}</p>
                  <p className="mt-2 text-xs text-slate-500">Added · {doc.createdAt}</p>
                </div>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-red-400/40 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <button className="text-left text-xs font-semibold text-emerald-200 transition hover:text-emerald-100">
                View insights →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DocumentsPage;
