import { useState } from "react";

function UserAccess() {
  const [role, setRole] = useState("guest");

  let accessText = "";
  if (role === "guest") {
    accessText = "Guest access";
  } else if (role === "user") {
    accessText = "User access";
  } else if (role === "admin") {
    accessText = "Admin access";
  }

  return (
    <div>
      <h2>User Access</h2>
      <p>{accessText}</p>

      <button onClick={() => setRole("guest")}>Guest</button>
      <button onClick={() => setRole("user")}>User</button>
      <button onClick={() => setRole("admin")}>Admin</button>
    </div>
  );
}

export default UserAccess;
