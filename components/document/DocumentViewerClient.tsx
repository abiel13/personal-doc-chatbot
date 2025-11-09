'use client';

import dynamic from "next/dynamic";

type DocumentViewerProps = {
  fileUrl: string;
  title: string;
};

const DocumentViewer = dynamic(async () => import("./DocumentViewer"), {
  loading: () => (
    <div className="flex h-[80vh] w-full items-center justify-center rounded-[28px] border border-white/10 bg-slate-950/60 text-sm text-slate-300">
      Loading document preview…
    </div>
  ),
});

const DocumentViewerClient = (props: DocumentViewerProps) => (
  <DocumentViewer {...props} />
);

export default DocumentViewerClient;

