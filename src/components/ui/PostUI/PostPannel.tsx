
import type { PostResponseModel } from "../../../modules/posts/types";
import Seperator from "../Seperator";
import "./PostPannel.css";
import UserSmallBanner from "../UserSmallBanner";
import { useNavigate } from "react-router-dom";
import { getData } from "../../../services/api";
import type { UserResponseModel } from "../../../modules/users/types";

type PostProps = {
  postData: PostResponseModel;
  onClick?: () => void;
};

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/users`;

function PostPannel({ postData, onClick }: PostProps) {
  const nav = useNavigate();

  async function openProfile() {
    try {
      const userData = await getData<UserResponseModel>(
        `${URL}/handle/${encodeURIComponent(postData.userHandle)}`,
      );
      if (userData?.userHandle) nav(`/user_profile/${userData.userHandle}`);
    } catch (error) {
      console.error("Failed to load user profile:", error);
    }
  }

  return (
    <article className="post-panel" onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      }}>
      <div onClick={(event) => event.stopPropagation()}>
        <UserSmallBanner
          url={`${URL}/profile/get/handle/${postData.userHandle}`}
          handle={postData.userHandle}
          scale={0.3}
          fontSize={30}
          onClick={openProfile}
        />
      </div>
      <h2>{postData.postName}</h2>
      <div className="post-meta">
        <span>◉ {postData.viewCount} views</span>
        <span>♥ {postData.likeCount} likes</span>
        <span>Uploaded {postData.postDate.toString()}</span>
      </div>
      <Seperator />
      <p>{postData.description}</p>
    </article>
  );
}

export default PostPannel;
