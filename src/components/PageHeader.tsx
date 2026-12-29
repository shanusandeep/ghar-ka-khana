import { GlobalSearchButton } from "@/components/GlobalSearchButton";
import HamburgerMenu from "@/components/HamburgerMenu";
import { ArrowLeft, Settings } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

interface PageHeaderProps {
  showBackButton?: boolean;
  backTo?: string;
  activeSection?: string;
  onMenuClick?: () => void;
}

const links = [
  { to: "/todays-menu", label: "Today's menu" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about-us", label: "About" },
];

const PageHeader = ({
  showBackButton = false,
  backTo = "/",
  activeSection = "menu",
  onMenuClick,
}: PageHeaderProps) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white text-ink">
      <div className="container flex h-[4.5rem] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          {showBackButton && (
            <Link
              to={backTo}
              aria-label="Back"
              className="focus-ring -ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-ink/5"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
          )}
          <Link to="/" className="focus-ring poster whitespace-nowrap pt-1 text-[1.75rem] md:text-4xl">
            Ghar Ka Khana
          </Link>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <nav className="mr-4 hidden items-center gap-7 lg:flex" aria-label="Main">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `focus-ring whitespace-nowrap py-2 text-lg font-medium decoration-2 underline-offset-8 hover:underline ${
                    isActive ? "underline" : ""
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <GlobalSearchButton />

          {user && (
            <Link
              to="/admin"
              aria-label="Admin"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg hover:bg-ink/5"
            >
              <Settings className="h-5 w-5" />
            </Link>
          )}

          <HamburgerMenu activeSection={activeSection} onMenuClick={onMenuClick} />
        </div>
      </div>
    </header>
  );
};

export default PageHeader;
