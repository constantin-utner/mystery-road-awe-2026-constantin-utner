import { useEffect, useState } from "react";

export default function WebSocketDemo() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Connecting");

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:3001/ws");

    socket.addEventListener("open", () => {
      console.log("WebSocket open");

      setStatus("Connected");
      socket.send("Hello Server");
    });

    socket.addEventListener("message", (event) => {
      console.log("WebSocket message:", event.data);

      setMessage(event.data);
      socket.close();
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
      <p>Received message: {message}</p>
    </section>
  );
}
