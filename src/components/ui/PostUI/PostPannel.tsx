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
        `${URL}/handle/${postData.userHandle}`,
      );

      nav(`/user_profile/${userData?.userHandle}`);
    } catch (error) {
      console.error("Failed to load user profile:", error);
    }
  }

  return (
    <div
      className="post-panel"
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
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

      <div>
        <p style={{ fontSize: "10px", lineHeight: "1px" }}>
          • Views {postData.viewCount} • Likes {postData.likeCount} • Uploaded{" "}
          {postData.postDate.toString()}
        </p>
      </div>

      <Seperator />

      <p style={{ fontSize: "10px" }}>{postData.description}</p>
    </div>
  );
}

export default PostPannel;
