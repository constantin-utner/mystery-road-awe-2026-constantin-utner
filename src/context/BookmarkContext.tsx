import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { ClientMessage } from "../../shared/messages";

// Defines which values and functions the Context makes available to child components.
type BookmarkContextValue = {
  bookmarkIds: string[];
  toggleBookmark: (evidenceId: string) => void;
};

// Creates the Context. The Provider will supply its values to child components.
// Without a Provider, the Context value is undefined.
export const BookmarkContext = createContext<BookmarkContextValue | undefined>(
  undefined,
);

type BookmarkProviderProps = {
  children: ReactNode;
  bookmarkIds: string[];
  sendMessage: (message: ClientMessage) => void;
};

export function BookmarkProvider({
  children,
  bookmarkIds,
  sendMessage,
}: BookmarkProviderProps) {
  function toggleBookmark(evidenceId: string) {
    sendMessage({
      type: "bookmark.set",
      evidenceId,
      bookmarked: !bookmarkIds.includes(evidenceId),
    });
  }

  return (
    <BookmarkContext.Provider
      value={{ bookmarkIds, toggleBookmark }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

// Custom hook (Consumer) that lets child components access the Context using useBookmarks().
// Throws an error if the component is not wrapped in a BookmarkProvider.
export function useBookmarks() {
  const context = useContext(BookmarkContext);

  if (context === undefined) {
    throw new Error("useBookmarks must be used inside a BookmarkProvider");
  }

  return context;
}
