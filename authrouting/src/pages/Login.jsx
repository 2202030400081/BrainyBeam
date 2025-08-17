import React from "react";

export default function Login({ onLogin }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🔑 Login Page</h1>
      <button
        onClick={onLogin}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}