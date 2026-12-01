import { useState, useEffect } from "react";
import type { PostResponseModel } from "../../../modules/posts/types";
import { getData, postData } from "../../../services/api";
import VideoPlayer from "../../../components/ui/file/VideoPlayer";

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/posts`;

import { useLocation } from "react-router-dom";
import Seperator from "../../../components/ui/Seperator";
import MediaHookUp from "../../../components/ui/file/MediaHookUp";

import "./PostViewerPage.css";
function PostViewerPage() {
  const location = useLocation();
  const postData = location.state?.postData as PostResponseModel;

  if (!postData) return <div>No post selected.</div>;

  const fileUrl = `${URL}/search/${postData.searchTitle}/post`;
  return (
    <div>
      {postData && (
        <div className="center">
          <h1>{postData.postName}</h1>
          <Seperator />
          <MediaHookUp url={fileUrl} />
          <p className="desc-panel">{postData.description}</p>
        </div>
      )}
    </div>
  );
}

export default PostViewerPage;
