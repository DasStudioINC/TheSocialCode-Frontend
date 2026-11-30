import { useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../utils/storage";
import LoginPage from "../../modules/login/pages/LoginPage";

import "./Layout.css";
import type { UserRequestModel, UserResponseModel } from "../../modules/users/types";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserResponseModel | null>(() => getUser());

  if (!user) {
    return <LoginPage onLogin={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div className="parent">
      <header className="top_header">
        <Link to="/">
          <h1>The Social Code</h1>
        </Link>

        <div className="tabs">
          <Link to="/user_profile">
            <p>PROFILE</p>
          </Link>

          <Link to="/upload_page">
            <p>UPLOAD</p>
          </Link>
        </div>
      </header>

      <main className="container">{children}</main>
    </div>
  );
};
