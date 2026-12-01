import { useNavigate } from "react-router-dom";
import { getData, postData } from "../../services/api";

type TSCButton = {
  t?: "like" | "follow" | "comment" | "Post" | "Back" | "View";

  message?: string;
  iuserhandle?: string;
  puserhandle?: string;
  searchTitle?: string;

  error?: (errorMessage: string) => void;
};

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/interactions`;

function TSCButton({
  t,
  message,
  iuserhandle,
  puserhandle,
  searchTitle,
  error,
}: TSCButton) {
  const nav = useNavigate();
  async function press() {
    try {
      if (t === "follow") {
        const data = await postData(
          `${URL}/follow?iuh=${iuserhandle}&puh=${puserhandle}`,
        );
        window.location.reload();
        console.log("e");
      }

      if (t === "Back") {
        nav("/home");
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : `Error happend while attempting to do ${t}`;
      error?.(msg);
    }
  }

  return (
    <button
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        margin: "10px",
        background: `${t !== "Back" ? "#00db37" : "#db2100"}`,
        padding: "12px",
        border: "2px solid #ffffff",
        borderRadius: "13px",
        height: "20px",
        color: "White",
      }}
      onClick={press}
    >
      {message}
    </button>
  );
}

export default TSCButton;
