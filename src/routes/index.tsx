import { Routes, Route, Navigate } from "react-router-dom";

import UserProfilePage from "../modules/users/pages/UserProfilePage";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/user_profile" replace />} />
    <Route
      path="/user_profile"
      element={<UserProfilePage userHandle="yurpha" />}
    />
    <Route path="*" element={<p>Page not found</p>} />
  </Routes>
);
