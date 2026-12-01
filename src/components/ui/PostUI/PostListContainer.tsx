import { useState, useEffect } from "react";
import type { PostResponseModel } from "../../../modules/posts/types";
import { getData, postData } from "../../../services/api";
import PostPannel from "./PostPannel";
import { useNavigate } from "react-router-dom";
type Props = {
  userHandle?: string;
};

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/posts`;
function PostListViewBox({ userHandle = "" }: Props) {
  const [posts, setPostsData] = useState<PostResponseModel[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [index, setIndex] = useState(1);

  const nav = useNavigate();

  async function fetchPosts(handleToFetch?: string) {
    const handle = handleToFetch ?? userHandle;

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const query = new URLSearchParams();

      if (handle.trim()) {
        query.append("userhandle", handle);
      }

      query.append("index", index.toString());

      const data = await getData<PostResponseModel[]>(
        `${URL}/filter?${query.toString()}`,
      );

      if (data.length === 0 && index > 1) {
        setIndex((prev) => Math.max(1, prev - 1));
        return;
      }

      setPostsData(data);
    } catch (err) {
      setPostsData([]);
      setError(err instanceof Error ? err.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts(userHandle);
  }, [userHandle, index]);

  function Next(iterate: number) {
    setIndex((prev) => prev + iterate);
  }

  function Back(iterate: number) {
    setIndex((prev) => Math.max(1, prev - iterate));
  }

  return (
    <div>
      <div style={{ display: "flex" }}>
        <button onClick={() => Back(1)}>Back</button>
        <button onClick={() => Next(1)}>Next</button>
        <p style={{ fontSize: "10px", padding: "5px" }}>Page {index}</p>
      </div>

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
