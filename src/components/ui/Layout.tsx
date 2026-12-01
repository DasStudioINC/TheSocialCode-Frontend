import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser } from "../../utils/storage";
import LoginPage from "../../modules/login/pages/LoginPage";

import "./Layout.css";
import type {
  UserRequestModel,
  UserResponseModel,
} from "../../modules/users/types";
import UserSmallBanner from "./UserSmallBanner";
import { postData } from "../../services/api";

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/users`;

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserResponseModel | null>(() => getUser());
  const nav = useNavigate();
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
          <Link to="/home">HOME</Link>

          <UserSmallBanner
            url={`${URL}/profile/get/handle/${user.userHandle}`}
            handle={user.userHandle}
            scale={0.3}
            fontSize={30}
            onClick={() => nav(`/user_profile/${user.userHandle}`)}
          />
        </div>
      </header>

      <main className="container">{children}</main>
    </div>
  );
};
