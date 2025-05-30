"use client";

import React, { useState } from "react";
import { Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (
      file &&
      !["application/pdf", "text/plain", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(
        file.type
      )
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

    // TODO: Add upload logic (e.g. API call to backend + MongoDB + S3)
    alert(`Uploading: ${selectedFile.name}`);
  };

  return (
    <div className="min-h-screen bg-[#f7f5ff] dark:bg-[#131218] p-6">
      <div className="max-w-xl mx-auto bg-white dark:bg-[#1b1b26] p-8 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-[#4b3ca8] dark:text-white">
          Upload Document
        </h1>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Supported formats: PDF, TXT, DOCX
        </p>

        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center">
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center space-y-2"
          >
            <Upload className="text-[#4b3ca8] dark:text-white" size={36} />
            <span className="text-[#4b3ca8] dark:text-white font-medium">
              Click to browse or drag and drop file
            </span>
            <input
              id="file-upload"
              type="file"
              accept=".pdf, .txt, .docx"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {selectedFile && (
            <div className="mt-4 flex items-center gap-3 justify-center">
              <FileText className="text-[#4b3ca8]" />
              <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">
                {selectedFile.name}
              </span>
            </div>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-500 mt-4 font-medium">{error}</p>
        )}

        <Button
          onClick={handleUpload}
          className="mt-6 bg-[#4b3ca8] hover:bg-[#3c2f89] text-white w-full"
        >
          Upload Document
        </Button>
      </div>
    </div>
  );
};

export default UploadPage;
