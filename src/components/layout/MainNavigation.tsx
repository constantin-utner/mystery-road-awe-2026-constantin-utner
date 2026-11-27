import { NavButton } from "./NavButton";

type MainNavigationProps = {
  participants: string[];
  displayName: string;
  status: string;
};

export function MainNavigation({
  participants,
  displayName,
  status,
}: MainNavigationProps) {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      <NavButton label="Dashboard" to="/dashboard" />
      <NavButton label="Evidence" to="/evidence" />
      <NavButton label="People & Locations" to="/team" />
      <NavButton label="Timeline" to="/timeline" />
      <NavButton label="Workspace" to="/workspace" />
      <div className="presence-list">
        <span>{status}</span>

        {participants.map((participant, index) => (
          <span key={index} className="presence-tag">
            {participant}
            {participant === displayName ? " (You)" : ""}
          </span>
        ))}
      </div>
    </nav>
  );
}
