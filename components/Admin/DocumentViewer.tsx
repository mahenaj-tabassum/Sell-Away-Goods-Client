"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FileX } from "lucide-react";
import ErrorState from "@/components/Shared/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { fetchDocument } from "@/services/admin";

export default function DocumentViewer({ reference }: { reference?: string }) {
  const q = useApiQuery(reference ? `doc:${reference}` : null, () =>
    fetchDocument(reference!),
  );
  const [url, setUrl] = useState<string | null>(null);

  // a plain <img src> or <a href> would get 401, so the Blob URL is made from the fetched bytes
  useEffect(() => {
    if (!q.data) return;
    const u = URL.createObjectURL(q.data);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [q.data]);

  if (!reference) {
    return (
      <p className="flex items-center gap-2 rounded-xl border border-dashed px-4 py-6 text-sm text-muted-foreground">
        <FileX className="size-4" /> No document was uploaded.
      </p>
    );
  }
  if (q.loading && !q.data)
    return <Skeleton className="h-72 w-full rounded-xl" />;
  if (!q.data || !url)
    return (
      <ErrorState
        title="Couldn't load the document"
        message={q.error}
        onRetry={q.refetch}
      />
    );

  const isPdf = q.data.type === "application/pdf";
  return (
    <div className="space-y-2">
      {isPdf ? (
        <iframe
          src={url}
          title="Submitted document"
          className="h-96 w-full rounded-xl border bg-card"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt="Submitted document"
          className="max-h-96 w-full rounded-xl border bg-card object-contain"
        />
      )}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ExternalLink className="size-4" /> Open in a new tab
      </a>
    </div>
  );
}
