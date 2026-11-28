import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import type {
  ClientMessage,
  ServerMessage,
} from "../../shared/messages";
import type { PageName } from "./pageTypes";
import { AppHeader } from "../components/layout/AppHeader";
import { AppFooter } from "../components/layout/AppFooter";
import { CurrentPage } from "./CurrentPage";
import { BookmarkProvider } from "../context/BookmarkContext";

export function App() {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [status, setStatus] = useState("Connecting");
  const [participants, setParticipants] = useState<string[]>([]);
  const [bookmarkIds, setBookmarkIds] = useState<string[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:3001/ws");

    socketRef.current = socket;

    socket.addEventListener("open", () => {
      console.log("WebSocket open");
      setStatus("Connected");
    });

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data) as ServerMessage;

      if (message.type === "welcome") {
        setDisplayName(message.displayName);
      }

      if (message.type === "presence") {
        setParticipants(message.participants);
      }

      if (message.type === "workspace.snapshot") {
        setBookmarkIds(message.snapshot.bookmarks.evidenceIds);
      }

      if (message.type === "bookmark.changed") {
        setBookmarkIds((previousIds) => {
          if (message.bookmarked) {
            if (previousIds.includes(message.evidenceId)) {
              return previousIds;
            }

            return [...previousIds, message.evidenceId];
          }

          return previousIds.filter(
            (id) => id !== message.evidenceId,
          );
        });
      }
    });

    socket.addEventListener("close", (event) => {
      console.log("WebSocket close:", {
        code: event.code,
        reason: event.reason,
        wasClean: event.wasClean,
      });

      setStatus("Disconnected");
      setParticipants([]);
      setDisplayName("");
    });

    socket.addEventListener("error", (event) => {
      console.error("WebSocket error:", event);
    });

    return () => {
      socket.close();
      socketRef.current = null;
    };
  }, []);

  function sendMessage(message: ClientMessage) {
    const socket = socketRef.current;

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }

  function navigateTo(page: PageName) {
    const path = page === "people" ? "/team" : `/${page}`;
    navigate(path);
  }

  return (
    <>
      <AppHeader
        participants={participants}
        displayName={displayName}
        status={status}
      />
      <main className="app-main">
        <BookmarkProvider
          bookmarkIds={bookmarkIds}
          sendMessage={sendMessage}
        >
          <CurrentPage onNavigate={navigateTo} />
        </BookmarkProvider>
      </main>
      <AppFooter />
    </>
  );
}
