
import { useNavigate } from "react-router-dom";
import { postData } from "../../services/api";
import { useState } from "react";

type TSCButton = {
  t?: "like" | "follow" | "comment" | "Post" | "Back" | "View";
  message?: string;
  iuserhandle?: string;
  puserhandle?: string;
  searchTitle?: string;
  isFollowing?: boolean;
  error?: (errorMessage: string) => void;
  onSuccess?: (isFollowing: boolean) => void;
  onClick?: () => void;
};

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/interactions`;

function TSCButton({
  t,
  message,
  iuserhandle,
  puserhandle,
  isFollowing = false,
  error,
  onSuccess,
  onClick,
}: TSCButton) {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  async function press() {
    if (loading) return;

    try {
      if (t === "follow") {
        setLoading(true);

        await postData(
          `${URL}/follow?iuh=${encodeURIComponent(iuserhandle ?? "")}&puh=${encodeURIComponent(puserhandle ?? "")}`
        );

        onSuccess?.(!isFollowing);
      }

      if (t === "Back") {
        if (onClick) {
          onClick();
        } else {
          nav("/home");
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : `Error happened while attempting to do ${t}`;

      error?.(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        margin: "10px",
        background:
          t === "Back" || (t === "follow" && isFollowing)
            ? "#db2100"
            : "#00db37",
        padding: "12px",
        border: "2px solid #ffffff",
        borderRadius: "13px",
        height: "20px",
        color: "White",
      }}
      onClick={press}
      disabled={loading}
    >
      {loading
        ? "Loading..."
        : t === "follow"
          ? isFollowing
            ? "Unfollow"
            : "Follow"
          : message}
    </button>
  );
}

export default TSCButton;
