import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Next.js Pages Router</h1>
      <p>This is a test project for VibeLand E2E testing.</p>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => setCount((count) => count + 1)}
          style={{
            padding: "0.5rem 1rem",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Count is {count}
        </button>
      </div>
      <p style={{ marginTop: "1rem", color: "#888" }}>
        Click the button to test interactivity.
      </p>
    </div>
  );
}
