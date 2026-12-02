
import { useState, useEffect } from "react";
import type { PostResponseModel } from "../../../modules/posts/types";
import { getData } from "../../../services/api";
import PostPannel from "./PostPannel";
import { useNavigate } from "react-router-dom";

type Props = {
  userHandle?: string;
};

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/posts`;

function PostListViewBox({ userHandle = "" }: Props) {
  const [posts, setPostsData] = useState<PostResponseModel[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [index, setIndex] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const nav = useNavigate();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIndex(1);
      setSearchTerm(searchInput.trim());
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;

    async function fetchPosts() {
      setLoading(true);
      setError(null);

      try {
        const query = new URLSearchParams();

        if (userHandle.trim()) {
          query.append("userhandle", userHandle);
        }

        if (searchTerm) {
          query.append("postname", searchTerm);
        }

        query.append("index", index.toString());

        const data = await getData<PostResponseModel[]>(
          `${URL}/filter?${query.toString()}`
        );

        if (cancelled) return;

        if (data.length === 0 && index > 1) {
          setIndex((prev) => Math.max(1, prev - 1));
          return;
        }

        setPostsData(data);
      } catch (err) {
        if (cancelled) return;

        setPostsData([]);
        setError(err instanceof Error ? err.message : "Failed to load posts");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      cancelled = true;
    };
  }, [userHandle, index, searchTerm]);

  function Next(iterate: number) {
    setIndex((prev) => prev + iterate);
  }

  function Back(iterate: number) {
    setIndex((prev) => Math.max(1, prev - iterate));
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          padding: "5px",
          height: "40px"
        }}
      >
        <input
          placeholder="Search..."
          type="text"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <button onClick={() => Back(1)}>Back</button>
        <button onClick={() => Next(1)}>Next</button>

        <p style={{ fontSize: "10px", padding: "5px", lineHeight: "10px" }}>
          Page {index}
        </p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {posts.map((post) => (
        <PostPannel
          key={post.searchTitle}
          postData={post}
          onClick={() => nav("/post", { state: { postData: post } })}
        />
      ))}
    </div>
  );
}

export default PostListViewBox;
