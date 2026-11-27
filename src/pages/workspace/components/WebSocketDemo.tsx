import { useEffect, useState } from "react";

export default function WebSocketDemo() {
  const [displayName, setDisplayName] = useState("");
  const [status, setStatus] = useState("Connecting");

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:3001/ws");

    socket.addEventListener("open", () => {
      console.log("WebSocket open");
      setStatus("Connected");
    });

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);

      if (message.type === "welcome") {
        setDisplayName(message.displayName);
      }
    });

    socket.addEventListener("close", (event) => {
      console.log("WebSocket close:", {
        code: event.code,
        reason: event.reason,
        wasClean: event.wasClean,
      });

      setStatus("Disconnected");
    });

    socket.addEventListener("error", (event) => {
      console.error("WebSocket error:", event);
    });

    return () => {
      socket.close();
    };
  }, []);

  return (
    <section>
      <h2>WebSocket Demo</h2>
      <p>Connection status: {status}</p>
      <p>Display name: {displayName}</p>
    </section>
  );
}
