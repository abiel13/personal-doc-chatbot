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
    <div className="min-h-screen bg-[#f7f5ff] dark:bg-[#131218] p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#4b3ca8] dark:text-white">
            Your Documents
          </h1>
          <Link href="/dashboard/documents/upload">
            <Button className="bg-[#4b3ca8] hover:bg-[#3c2f89] text-white">
              + Add Document
            </Button>
          </Link>
        </div>

        {documents.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">No documents yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-white dark:bg-[#1b1b26] p-4 rounded-2xl shadow flex flex-col justify-between h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-[#4b3ca8] p-2 rounded-xl">
                    <FileText size={28} color="white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#1e1b2e] dark:text-white">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Type: {doc.type}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Added: {doc.createdAt}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentsPage;
