import { useEffect, useState } from "react";
import type { UserResponseModel } from "../types";

import { getData } from "../../../services/api";

import ImageViewer from "../../../components/ui/file/ImageViewer";
import { SubscriptionBadge } from "../../../components/ui/SubscriptionBadge";
import { ErrorBanner } from "../../../components/ui/ErrorBanner";

import { LoadingState } from "../../../components/ui/LoadingState";

const URL = "http://localhost:8080/api/v1/users";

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
          <ImageViewer
            url={`${URL}/profile/get/handle/${userData?.userHandle}`}
            shape="circle"
            size={40}
          />
        </div>
      )}
    </div>
  );
}

export default LoadUserProfilePage;
