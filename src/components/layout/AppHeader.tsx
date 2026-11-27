import { AppBrand } from "./AppBrand";
import { MainNavigation } from "./MainNavigation";

type AppHeaderProps = {
  participants: string[];
  displayName: string;
  status: string;
};

export function AppHeader({
  participants,
  displayName,
  status,
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <AppBrand />
        <MainNavigation
          participants={participants}
          displayName={displayName}
          status={status}
        />
      </div>
    </header>
  );
}
