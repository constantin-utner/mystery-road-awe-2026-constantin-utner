export type WelcomeMessage = {
  type: "welcome";
  displayName: string;
};

export type PresenceMessage = {
  type: "presence";
  participants: string[];
};

export type BookmarkSetMessage = {
  type: "bookmark.set";
  evidenceId: string;
  bookmarked: boolean;
};

export type BookmarkChangedMessage = {
  type: "bookmark.changed";
  evidenceId: string;
  bookmarked: boolean;
};

export type ClientMessage = BookmarkSetMessage;

export type ServerMessage =
  | WelcomeMessage
  | PresenceMessage
  | BookmarkChangedMessage;
