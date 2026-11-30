import { useState, useEffect } from "react";
import type { PostResponseModel} from "../../modules/posts/types";
import { getData, postData } from "../../services/api";
import PostPannel from "./PostPannel";
type Props = {
    userHandle: string;
}

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/posts`;
function PostListViewBox({userHandle}: Props){
    const [posts, setPostsData] = useState<PostResponseModel[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const [index, setIndex] = useState(1);

    async function fetchPosts(handleToFetch: string = userHandle) {
        if (!handleToFetch.trim()) return;
    
        setLoading(true);
        setError(null);
        setMessage(null);
    
        try {
          const data = await getData<PostResponseModel[]>(
            `${URL}/filter?userhandle=${handleToFetch}&index=${index}`,
          );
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
      }, []);


      return (
        <div>
            <div style={{display: "flex"}}>
                <button>Back</button>
                <button>Next</button>
            </div>

           {posts.map((post) => (
             <PostPannel key={post.searchTitle} t="text" postData={post}/>
            ))}
        </div>
      )
}

export default PostListViewBox;