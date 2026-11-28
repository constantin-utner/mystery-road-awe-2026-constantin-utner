import type { HypothesisDraft, WorkspaceSnapshot } from "./domain";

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

export type NoteEditingMessage = {
  type: "note.editing";
  evidenceId: string;
  editing: boolean;
};

export type NoteSaveMessage = {
  type: "note.save";
  evidenceId: string;
  text: string;
  baseVersion: number;
};

export type NoteEditingChangedMessage = {
  type: "note.editing.changed";
  evidenceId: string;
  displayName: string;
  editing: boolean;
};

export type NoteChangedMessage = {
  type: "note.changed";
  evidenceId: string;
  text: string;
  version: number;
};

export type HypothesisEditingMessage = {
  type: "hypothesis.editing";
  editing: boolean;
};

export type HypothesisSaveMessage = {
  type: "hypothesis.save";
  draft: HypothesisDraft;
  baseVersion: number;
};

export type HypothesisEditingChangedMessage = {
  type: "hypothesis.editing.changed";
  displayName: string;
  editing: boolean;
};

export type HypothesisChangedMessage = {
  type: "hypothesis.changed";
  draft: HypothesisDraft;
  version: number;
};

export type WorkspaceSnapshotMessage = {
  type: "workspace.snapshot";
  snapshot: WorkspaceSnapshot;
};

export type NoteConflictMessage = {
  type: "note.conflict";
  evidenceId: string;
  baseVersion: number;
  currentVersion: number;
};

export type HypothesisConflictMessage = {
  type: "hypothesis.conflict";
  baseVersion: number;
  currentVersion: number;
};

export type ErrorMessage = {
  type: "protocol.error";
  message: string;
};

export type ClientMessage =
  | BookmarkSetMessage
  | NoteEditingMessage
  | NoteSaveMessage
  | HypothesisEditingMessage
  | HypothesisSaveMessage;

export type ServerMessage =
  | WelcomeMessage
  | PresenceMessage
  | BookmarkChangedMessage
  | NoteEditingChangedMessage
  | NoteChangedMessage
  | HypothesisEditingChangedMessage
  | HypothesisChangedMessage
  | WorkspaceSnapshotMessage
  | NoteConflictMessage
  | HypothesisConflictMessage
  | ErrorMessage;
