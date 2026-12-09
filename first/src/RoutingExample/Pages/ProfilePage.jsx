import React from "react";
import { useParams } from "react-router-dom";
export default function ProfilePage() {
  let { name, dsg, email } = useParams();
  return (
    <div>
      <h1>This is ProfilePage</h1>
      <h2>Name:{name}</h2>
      <h2>Designation:{dsg}</h2>
      <h2>Email:{email}</h2>
    </div>
  );
}
