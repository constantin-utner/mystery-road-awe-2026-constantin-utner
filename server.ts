import express from "express";
import type { Request, Response, NextFunction } from "express";
import { WebSocket, WebSocketServer } from "ws";
import type { ClientMessage, ServerMessage } from "./shared/messages";
import type { WorkspaceSnapshot, VersionedNote } from "./shared/domain";

const app = express();
const port = 3001;
const dataDirectory = `${import.meta.dirname}/public/data`;

async function simulateApiConditions(
  req: Request,
  res: Response,
  next: NextFunction,
) {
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

type Participant = {
  displayName: string;
  sessionId: string;
};

const DEFAULT_SESSION_ID = "workspace";

const workspace: WorkspaceSnapshot = {
  bookmarks: {
    evidenceIds: [],
    version: 0,
  },
  notes: {},
  hypothesis: null,
};

function getNoteDocument(evidenceId: string): VersionedNote {
  if (!workspace.notes[evidenceId]) {
    workspace.notes[evidenceId] = {
      text: "",
      version: 0,
    };
  }

  return workspace.notes[evidenceId];
}

function updateNoteDocument(
  evidenceId: string,
  text: string
): VersionedNote {
  const note = getNoteDocument(evidenceId);

  note.text = text;
  note.version += 1;

  return note;
}

function updateBookmarkDocument(
  evidenceId: string,
  bookmarked: boolean,
) {
  const bookmarks = workspace.bookmarks;

  const alreadyBookmarked =
    bookmarks.evidenceIds.includes(evidenceId);

  if (bookmarked && !alreadyBookmarked) {
    bookmarks.evidenceIds.push(evidenceId);
    bookmarks.version += 1;
  }

  if (!bookmarked && alreadyBookmarked) {
    bookmarks.evidenceIds = bookmarks.evidenceIds.filter(
      (id) => id !== evidenceId,
    );

    bookmarks.version += 1;
  }

  return bookmarks;
}

const connectedClients = new Map<WebSocket, Participant>();

function getSessionParticipants(sessionId: string) {
  return [...connectedClients.entries()].filter(
    ([, participant]) => participant.sessionId === sessionId,
  );
}

function broadcastToSession(sessionId: string, message: ServerMessage) {
  const participants = getSessionParticipants(sessionId);

  for (const [socket] of participants) {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }
}

function broadcastPresence(sessionId: string) {
  const participants = getSessionParticipants(sessionId);

  const message: ServerMessage = {
    type: "presence",
    participants: participants.map(
      ([, participant]) => participant.displayName,
    ),
  };

  broadcastToSession(sessionId, message);
}

wss.on("connection", (socket) => {
  const displayName = generateDisplayName();
  const sessionId = DEFAULT_SESSION_ID;

  connectedClients.set(socket, {
    displayName,
    sessionId,
  });

  console.log(`${displayName} connected`);
  console.log("Online:", [...connectedClients.values()]);

  const message: ServerMessage = {
    type: "welcome",
    displayName: displayName,
  };

  socket.send(JSON.stringify(message));

  const snapshotMessage: ServerMessage = {
    type: "workspace.snapshot",
    snapshot: workspace,
  };

  socket.send(JSON.stringify(snapshotMessage));

  broadcastPresence(sessionId);

  socket.on("message", (rawMessage) => {
    const message = JSON.parse(
      rawMessage.toString(),
    ) as ClientMessage;

    if (message.type === "bookmark.set") {
      updateBookmarkDocument(
        message.evidenceId,
        message.bookmarked,
      );

      broadcastToSession(sessionId, {
        type: "bookmark.changed",
        evidenceId: message.evidenceId,
        bookmarked: message.bookmarked,
      });
    }
  });

  socket.on("close", () => {
    connectedClients.delete(socket);

    console.log(`${displayName} disconnected`);

    broadcastPresence(sessionId);
  });
});
