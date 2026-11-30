import type { SubscriptionType, UserRequestModel, UserResponseModel } from "../../users/types";
import { useState } from "react";
import { getUser, saveUser } from "../../../utils/storage";
import { getData } from "../../../services/api";
interface LoginPageProps {
  onLogin: (user: UserResponseModel) => void;
}

const URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/v1/users`;

function LoginPage({ onLogin }: LoginPageProps) {
  const [state, setState] = useState(true);

  const [handle, setHandle] = useState("");
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [description, setDescription] = useState("");
  const [subscriptiontype, setSubscriptionType] =
    useState<SubscriptionType | null>(null);

  const DEFAULT_PASSWORD = "test123";

 async function login() {
    if (!handle.trim()) {
        alert("Please enter your user handle.");
        return;
    }

    try {
        const savedUser = await getData<UserResponseModel>(
            `${URL}/handle/${handle}`,
        );

        if (!savedUser) {
            alert("No saved user found. Please sign up first.");
            return;
        }

        if (savedUser.userHandle !== handle) {
            alert("Incorrect user handle.");
            return;
        }

        onLogin(savedUser);
        saveUser(savedUser);
    } catch (error) {
        alert("Failed to retrieve user.");
    }
}

  function signup() {
    if (
      !handle ||
      !username ||
      !email ||
      !firstname ||
      !lastname ||
      !subscriptiontype
    ) {
      alert("Please enter all required fields.");
      return;
    }

    const newUser: UserRequestModel = {
      userHandle: handle,
      userName: username,
      firstName: firstname,
      lastName: lastname,
      password: DEFAULT_PASSWORD,
      description: description,
      email: email,
      subscriptionType: subscriptiontype,
    };

    const us = 
    saveUser(us);
    onLogin(us);
  }

  return (
    <div>
      {state ? (
        <div>
          <h1>Login</h1>

          <div>
            <span>User Handle:</span>
            <input
              type="text"
              placeholder="User Handle"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
          </div>

          <button onClick={login}>Login</button>

          <div>
            <span>Not registered? No worries, sign up here!</span>
            <button onClick={() => setState(false)}>Sign Up</button>
          </div>
        </div>
      ) : (
        <div>
          <h1>Sign Up</h1>

          <div>
            <span>User Handle:</span>
            <input
              type="text"
              placeholder="User Handle"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
          </div>

          <div>
            <span>Username:</span>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div>
            <span>Email:</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <span>First Name:</span>
            <input
              type="text"
              placeholder="First Name"
              value={firstname}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div>
            <span>Last Name:</span>
            <input
              type="text"
              placeholder="Last Name"
              value={lastname}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div>
            <span>Description:</span>
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <span>Subscription Type:</span>
            <input
              type="text"
              placeholder="Subscription Type"
              onChange={(e) =>
                setSubscriptionType(e.target.value as SubscriptionType)
              }
            />
          </div>

          <button onClick={signup}>Sign Up</button>

          <button onClick={() => setState(true)}>Back to Login</button>
        </div>
      )}
    </div>
  );
}

export default LoginPage;
