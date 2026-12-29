import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

interface HamburgerMenuProps {
  activeSection: string;
  onMenuClick?: () => void;
}

const items = [
  { key: "menu", label: "Menu", path: "/", surface: "bg-haldi text-ink" },
  { key: "todays-menu", label: "Today's menu", path: "/todays-menu", surface: "bg-mirch text-white" },
  { key: "reviews", label: "Reviews", path: "/reviews", surface: "bg-pudina text-white" },
  { key: "recipe-finder", label: "Recipe finder", path: "/recipe-finder", surface: "bg-neel text-white" },
  { key: "about", label: "About us", path: "/about-us", surface: "bg-rani text-white" },
];

const HamburgerMenu = ({ activeSection, onMenuClick }: HamburgerMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const go = (path: string, action?: () => void) => {
    setIsOpen(false);
    if (action) action();
    else navigate(path);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger
        aria-label="Open navigation menu"
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg hover:bg-ink/5"
      >
        <Menu className="h-6 w-6" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/60 data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-white text-ink duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right sm:w-[27rem]"
        >
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-5 md:px-7">
            <Dialog.Title className="poster pt-1 text-3xl">Ghar Ka Khana</Dialog.Title>
            <Dialog.Close
              aria-label="Close navigation menu"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg hover:bg-ink/5"
            >
              <X className="h-6 w-6" />
            </Dialog.Close>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="All pages">
            {items.map((item) => (
              <button
                key={item.key}
                onClick={() => go(item.path, item.key === "menu" ? onMenuClick : undefined)}
                aria-current={activeSection === item.key ? "page" : undefined}
                className={`${item.surface} flex min-h-[5rem] flex-1 items-end px-5 pb-3 text-left md:px-7 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current`}
              >
                <span className="poster text-5xl">{item.label}</span>
              </button>
            ))}
          </nav>

          <button
            onClick={() => go("/admin")}
            className="focus-ring h-14 shrink-0 px-5 text-left text-base font-medium text-ink/70 hover:text-ink md:px-7"
          >
            Admin login
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default HamburgerMenu;
