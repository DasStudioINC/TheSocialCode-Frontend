
import type { UserResponseModel } from "../../users/types";
import { useState } from "react";
import { saveUser } from "../../../utils/storage";
import { getData } from "../../../services/api";

interface LoginPageProps {
  onLogin: (user: UserResponseModel) => void;
}

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/users`;

function LoginPage({ onLogin }: LoginPageProps) {
  const [showSignup, setShowSignup] = useState(false);
  const [handle, setHandle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!handle.trim()) {
      setError("Enter your user handle to continue.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const savedUser = await getData<UserResponseModel>(
        `${URL}/handle/${encodeURIComponent(handle.trim())}`,
      );
      if (!savedUser || savedUser.userHandle !== handle.trim()) {
        setError("We couldn't find an account with that handle.");
        return;
      }
      saveUser(savedUser);
      onLogin(savedUser);
    } catch {
      setError("Unable to sign in. Check your handle and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand-mark">SC</div>
        <p className="login-eyebrow">YOUR COMMUNITY. YOUR CODE.</p>
        <h1>{showSignup ? "Join the community" : "Welcome back."}</h1>
        <p className="login-intro">
          {showSignup
            ? "The Social Code brings your projects and people together."
            : "Sign in to catch up with your community and share what you're building."}
        </p>
        {!showSignup ? (
          <form onSubmit={login} className="login-form">
            <label htmlFor="login-handle">User handle</label>
            <input
              id="login-handle"
              type="text"
              autoComplete="username"
              placeholder="e.g. yurpha"
              value={handle}
              onChange={(event) => setHandle(event.target.value)}
              autoFocus
            />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Continue"}
              <span aria-hidden="true">→</span>
            </button>
          </form>
        ) : (
          <div className="signup-notice">
            <p>Account registration is not connected to the backend yet.</p>
            <button type="button" onClick={() => setShowSignup(false)}>Back to sign in</button>
          </div>
        )}
        {!showSignup && (
          <p className="login-switch">
            New to The Social Code?{" "}
            <button type="button" onClick={() => setShowSignup(true)}>Learn about joining</button>
          </p>
        )}
        <div className="login-footer">A space to create, share, and connect.</div>
      </section>
    </main>
  );
}

export default LoginPage;
