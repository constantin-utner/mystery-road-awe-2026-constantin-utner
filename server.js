import express from "express";
import { WebSocketServer } from "ws";

const app = express();
const port = 3001;
const dataDirectory = `${import.meta.dirname}/public/data`;

async function simulateApiConditions(req, res, next) {
  const delay = Number(req.query.delay ?? 0);

  if (delay > 0 && delay <= 5000) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  if (req.query.error === "true") {
    return res.status(500).json({ message: "Simulierter Serverfehler" });
  }

  next();
}

app.get("/api/case", simulateApiConditions, (_req, res) => {
  res.sendFile(`${dataDirectory}/case.json`);
});

app.get("/api/evidence", simulateApiConditions, (_req, res) => {
  res.sendFile(`${dataDirectory}/evidence.json`);
});

app.get("/api/people", simulateApiConditions, (_req, res) => {
  res.sendFile(`${dataDirectory}/people.json`);
});

app.get("/api/locations", simulateApiConditions, (_req, res) => {
  res.sendFile(`${dataDirectory}/locations.json`);
});

app.get("/api/timeline", simulateApiConditions, (_req, res) => {
  res.sendFile(`${dataDirectory}/timeline.json`);
});

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`API läuft auf http://127.0.0.1:${port}`);
});

const wss = new WebSocketServer({
  server,
  path: "/ws",
});

function generateDisplayName() {
  const number = Math.floor(Math.random() * 9000) + 1000;

  return `Detective-${number}`;
}

wss.on("connection", (socket) => {
  const displayName = generateDisplayName();

  console.log(`${displayName} connected`);

  const message = {
    type: "welcome",
    displayName: displayName,
  };

  socket.send(JSON.stringify(message));

  socket.on("message", (message) => {
    console.log(message.toString());

    socket.send("Hello Client");
  });

  socket.on("close", () => {
    console.log(`${displayName} disconnected`);
  });
});
