import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [pw, setPw] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.password === pw);

    if (user) {
      login(user);
    } else {
      alert("비밀번호가 틀렸습니다");
    }
  };

  return (
    <div style={{
      padding: 20,
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #ffe4ec, #e6f0ff)"
    }}>
      <h1>🌿 호흡</h1>

      <input
        type="password"
        placeholder="4자리 비밀번호"
        onChange={(e) => setPw(e.target.value)}
      />

      <button onClick={handleLogin}>
        로그인
      </button>
    </div>
  );
}