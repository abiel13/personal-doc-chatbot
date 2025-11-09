"use client";

import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { MonitorDown, AlertCircle } from 'lucide-react';
import type { RenderError } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

type DocumentViewerProps = {
    fileUrl: string;
    title: string;
};

const workerUrl = `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`;

const DocumentViewer = ({ fileUrl, title }: DocumentViewerProps) => {
    const defaultLayoutPluginInstance = defaultLayoutPlugin({});

    return (
        <div className="flex h-[80vh] w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/60 shadow-lg shadow-emerald-500/10">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                    <MonitorDown size={16} className="text-emerald-300" />
                    <span className="line-clamp-1 font-medium">{title}</span>
                    <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:text-white"
                    >
                        Download
                    </a>
                </div>
            </div>

            <div className="relative flex-1 overflow-hidden bg-slate-950">
                <Worker workerUrl={workerUrl}>
                    <Viewer
                        fileUrl={fileUrl}
                        plugins={[defaultLayoutPluginInstance]}
                        theme="dark"
                        renderError={(error: RenderError) => (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate-300">
                                <AlertCircle className="h-10 w-10 text-red-400" />
                                <p className="max-w-sm text-center text-sm">
                                    {error.message ||
                                        'Unable to load this PDF preview. Please download the file instead.'}
                                </p>
                                <a
                                    href={fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:text-white"
                                >
                                    Open in new tab
                                </a>
                            </div>
                        )}
                    />
                </Worker>
            </div>
        </div>
    );
};

export default DocumentViewer;

