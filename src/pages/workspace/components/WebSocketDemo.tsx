import { useEffect, useState } from "react";

export default function WebSocketDemo() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Connecting");

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:3001/ws");

    socket.addEventListener("open", () => {
      setStatus("Connected");
      socket.send("Hello Server");
    });

    socket.addEventListener("message", (event) => {
      setMessage(event.data);
      socket.close();
    });

    socket.addEventListener("close", () => {
      setStatus("Disconnected");
    });

    socket.addEventListener("error", () => {
      console.error("WebSocket error");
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
