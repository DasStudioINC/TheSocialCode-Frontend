
import { Routes, Route, Navigate } from "react-router-dom";
import UserProfilePage from "../modules/users/pages/UserProfilePage";
import PostViewerPage from "../modules/posts/pages/PostViewerPage";
import HomePage from "../modules/home/pages/HomePage";
import UploaderPage from "../modules/uploader/pages/UploadPage";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/home" replace />} />
    <Route path="/home" element={<HomePage />} />
    <Route path="/user_profile/:userHandle" element={<UserProfilePage />} />
    <Route path="/uploader/uh/:userHandle" element={<UploaderPage />} />
    <Route path="/post" element={<PostViewerPage />} />
    <Route path="*" element={<p>Page not found</p>} />
  </Routes>
);
