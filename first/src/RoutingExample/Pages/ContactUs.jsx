import React from "react";
import { useSearchParams } from "react-router-dom";
export default function ContactUs() {
  let [searchParams] = useSearchParams();
  return (
    <div>
      <h1>This is ContactUsPage</h1>
      <h2>Name:{searchParams.get("name")}</h2>
      <h2>Email:{searchParams.get("email")}</h2>
      <h2>Phone:{searchParams.get("phone")}</h2>
      <h2>Name:{searchParams.get("name")}</h2>
    </div>
  );
}
