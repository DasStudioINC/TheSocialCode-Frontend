import { useState } from "react";
import { getUser, saveUser, removeUser } from "../../../utils/storage";
import type { UserRequestModel } from "../../users/types";

function LoginPage() {
  const [user, setUser] = useState<UserRequestModel | null>(() => getUser());


  const [handle, setHandle] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [firstname, setFirstName] = useState("");
    const [lastname, setLastName] = useState("");

    const [description, setDescription] = useState("");

  function login(){
    if()
  }
}
