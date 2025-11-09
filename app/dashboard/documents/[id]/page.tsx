import { getDocumentById } from "@/lib/actions/docs.actions";
import DocumentViewerClient from "@/components/document/DocumentViewerClient";
import { notFound } from "next/navigation";

type DocumentResponse = {
    document?: {
        _id: string;
        title: string;
        content: string;
        fileType: string;
        filePath: string;
        fileSize: number;
        createdAt: string;
        metadata?: Record<string, unknown>;
    };
};

const formatFileSize = (sizeInBytes: number) => {
    if (!Number.isFinite(sizeInBytes)) return "—";
    if (sizeInBytes < 1024) return `${sizeInBytes} B`;
    if (sizeInBytes < 1024 * 1024) {
        return `${(sizeInBytes / 1024).toFixed(1)} KB`;
    }
    return `${(sizeInBytes / (1024 * 1024)).toFixed(1)} MB`;
};

const DocumentPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const data = (await getDocumentById(id)) as DocumentResponse;
    const doc = data?.document;

    if (!doc) {
        notFound();
    }

    const isPdf = doc.fileType?.toLowerCase() === "pdf";
    const fileUrl = doc.filePath;

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-8 text-slate-200">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-[32px] border border-white/10 bg-white/5 px-6 py-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
                <div>
                    <h1 className="text-2xl font-semibold text-white">{doc.title}</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Uploaded on{" "}
                        {new Date(doc.createdAt).toLocaleDateString(undefined, {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                        })}{" "}
                        · {doc.fileType.toUpperCase()} · {formatFileSize(doc.fileSize)}
                    </p>
                </div>
                <a
                    href={doc.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:text-white"
                >
                    Open in New Tab
                </a>
            </div>

            {isPdf ? (
                <DocumentViewerClient fileUrl={fileUrl} title={doc.title} />
            ) : (
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-300 shadow-lg shadow-emerald-500/10">
                    <p>
                        Preview for <strong>{doc.fileType.toUpperCase()}</strong> files isn’t
                        available yet.
                    </p>
                    <p className="mt-2">
                        You can download the document using the button above.
                    </p>
                </div>
            )}
        </div>
    );
};

export default DocumentPage;