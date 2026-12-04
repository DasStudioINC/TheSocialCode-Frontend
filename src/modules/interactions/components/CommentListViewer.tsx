import { useEffect, useState } from "react";
import type { InteractionResponseModel } from "../types";
import { getData } from "../../../services/api";

import "./styles/CommentListViewer.css";
import CommentPannel from "./CommentPannel";

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/interactions`;

type Comment = {
  searchTitle: string;
};

function CommentListViewer({ searchTitle }: Comment) {
  const [interactionData, setInteractionData] = useState<
    InteractionResponseModel[]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setError(null);
      setLoading(true);
      setInteractionData([]);

      try {
        const data = await getData<InteractionResponseModel[]>(
          `${URL}/filter/comments?searchTitle=${encodeURIComponent(searchTitle)}`,
        );

        if (!cancelled) {
          setInteractionData(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load comments",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [searchTitle]);

  if (loading) {
    return <div>Loading comments...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (interactionData.length === 0) {
    return <div className="empty">No Comments Have Been Left On This Post</div>;
  }

  return (
    <div className="bg">
      {interactionData.map((data, index) => (
        <div key={index}>
          <CommentPannel
            userHandle={data.interactedUserhandle}
            comment={data.content}
          />
        </div>
      ))}
    </div>
  );
}

export default CommentListViewer;
