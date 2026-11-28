export type HypothesisDraft = {
  suspectId: string;
  nature: string;
  evidenceIds: string[];
  confidence: string;
  explanation: string;
  alternative: string;
  savedAt?: string;
};

export type VersionedNote = {
  text: string;
  version: number;
};

export type VersionedHypothesis = {
  draft: HypothesisDraft;
  version: number;
};

export type VersionedBookmarks = {
  evidenceIds: string[];
  version: number;
};

export type WorkspaceSnapshot = {
  bookmarks: VersionedBookmarks;
  notes: Record<string, VersionedNote>;
  hypothesis: VersionedHypothesis | null;
};
