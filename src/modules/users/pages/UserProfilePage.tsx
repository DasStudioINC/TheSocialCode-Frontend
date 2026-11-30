import { useEffect, useState } from "react";
import type { UserResponseModel } from "../types";

import { getData } from "../../../services/api";

import ImageViewer from "../../../components/ui/file/ImageViewer";
import { SubscriptionBadge } from "../../../components/ui/SubscriptionBadge";
import { ErrorBanner } from "../../../components/ui/ErrorBanner";

import { LoadingState } from "../../../components/ui/LoadingState";

import "../UserProfilePage.css";
import UserSmallBanner from "../../../components/ui/UserSmallBanner";
import TextBlock from "../../../components/ui/TextBlock";
import UserInfoBanner from "../../../components/ui/UserInfoBanner";
import TSCButton from "../../../components/ui/TSCButton";
import { getUser } from "../../../utils/storage";
import Seperator from "../../../components/ui/Seperator";

import PostListViewBox from "../../../components/ui/PostListContainer";

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/users`;

type UserProps = {
  userHandle: string;
};
function LoadUserProfilePage({ userHandle }: UserProps) {
  const [userData, setUserData] = useState<UserResponseModel | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function fetchUser(handleToFetch: string = userHandle) {
    if (!handleToFetch.trim()) return;

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const data = await getData<UserResponseModel>(
        `${URL}/handle/${handleToFetch}`,
      );
      setUserData(data);
    } catch (err) {
      setUserData(null);
      setError(err instanceof Error ? err.message : "Failed to load User");
    } finally {
      setLoading(false);
    }
  }

  
  useEffect(() => {
    fetchUser(userHandle);
  }, []);

  return (
    <div className="grid">
      {userData && (
        <div>
          <div className="top">
            <UserSmallBanner
              url={`${URL}/profile/get/handle/${userData?.userHandle}`}
              handle={userData?.userHandle}
              username={userData?.userName}
            />

            <div>
              <UserInfoBanner
                message="Follower Count"
                value={userData?.followerCount}
              />

              <UserInfoBanner
                message="Post Count"
                value={userData?.postCount}
                bgc="#034d8e"
              />
            </div>

            <TSCButton t="follow" message={`follow ${userData?.userHandle}`} iuserhandle={getUser()?.userHandle} puserhandle={userData.userHandle}/>
            <TSCButton t="Back" message="BACK"/>
          </div>

          <div className="desc">
            <h4 >{userData?.description}</h4>
          </div>
          <Seperator color= "#222" />

          <PostListViewBox userHandle={userData?.userHandle}/>
        </div>
      )}
    </div>
  );
}

export default LoadUserProfilePage;
