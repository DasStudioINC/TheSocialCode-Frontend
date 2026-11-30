import { getData } from "../../services/api";

type TSCButton = {
  t?: "like" | "follow" | "comment" | "Post";

  message?: string;
  iuserhandle: string;
  puserhandle: string;
  searchTitle?: string;

  error: (errorMessage: string) => void;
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
  async function press() {
    try {
      if (t === "follow") {
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : `Error happend while attempting to do ${t}`;
      error(msg);
    }
  }

  return <button onClick={press}>{message}</button>;
}

export default TSCButton;
