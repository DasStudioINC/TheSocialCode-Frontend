import { useState, useEffect } from "react";
import { getFile } from "../../../services/api";

type FileLoaderProp = {
  url: string;
  children: (fileUrl: string, contentType: string) => React.ReactNode;
  fallback?: React.ReactNode;
};

function FileLoader({ url, children, fallback }: FileLoaderProp) {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [contentType, setContentType] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      setFileUrl(null);
      setContentType("");

      try {
        const blob = await getFile(url);

        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);

        setFileUrl(objectUrl);
        setContentType(blob.type);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load file");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [url]);

  if (loading) {
    return <>{fallback ?? <p>Loading file...</p>}</>;
  }

  if (error || !fileUrl) {
    return <p>{error ?? "File unavailable"}</p>;
  }

  return <>{children(fileUrl, contentType)}</>;
}

export default FileLoader;
