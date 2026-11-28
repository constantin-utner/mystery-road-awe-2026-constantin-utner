export type WelcomeMessage = {
  type: "welcome";
  displayName: string;
};

export type PresenceMessage = {
  type: "presence";
  participants: string[];
};

export type ServerMessage = WelcomeMessage | PresenceMessage;
