import { useState } from "react";

export default function Home() {
  const [tab, setTab] = useState("home");

  return (
    <div style={{ padding: 20 }}>
      <h2>🌿 호흡</h2>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setTab("home")}>홈</button>
        <button onClick={() => setTab("thanks")}>감사</button>
        <button onClick={() => setTab("prayer")}>기도</button>
        <button onClick={() => setTab("done")}>완료</button>
      </div>

      <div style={{ marginTop: 20 }}>
        {tab === "home" && <div>홈 입력 영역</div>}
        {tab === "thanks" && <div>감사 탭</div>}
        {tab === "prayer" && <div>기도 탭</div>}
        {tab === "done" && <div>완료 탭</div>}
      </div>
    </div>
  );
}