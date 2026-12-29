import { Link, useNavigate } from "react-router-dom";

interface SiteFooterProps {
  /** On the home page this scrolls to the menu instead of navigating */
  onMenuClick?: () => void;
}

const linkClass = "focus-ring text-lg decoration-2 underline-offset-4 hover:underline";

const SiteFooter = ({ onMenuClick }: SiteFooterProps) => {
  const navigate = useNavigate();

  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="container pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1.3fr]">
          <div>
            <p className="max-w-[26ch] text-2xl font-medium leading-snug md:text-3xl">
              Traditional Indian cooking, made with love in Glen Allen, Virginia.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://wa.me/12017131850" target="_blank" rel="noopener noreferrer" className="btn btn-white">
                Order on WhatsApp
              </a>
              <a href="tel:+12017131850" className="btn btn-line">
                Call us
              </a>
            </div>
          </div>

          <ul className="space-y-3">
            <li>
              <button onClick={() => (onMenuClick ? onMenuClick() : navigate("/"))} className={linkClass}>
                Menu
              </button>
            </li>
            <li><Link to="/todays-menu" className={linkClass}>Today's menu</Link></li>
            <li><Link to="/reviews" className={linkClass}>Reviews</Link></li>
            <li><Link to="/recipe-finder" className={linkClass}>Recipe finder</Link></li>
            <li><Link to="/about-us" className={linkClass}>About us</Link></li>
          </ul>

          <ul className="space-y-3 text-lg">
            <li><a href="tel:+12017131850" className={linkClass}>(201) 713-1850</a></li>
            <li><a href="mailto:gharkakhanarva@gmail.com" className={`${linkClass} break-words`}>gharkakhanarva@gmail.com</a></li>
            <li>Glen Allen, VA</li>
          </ul>
        </div>

        <p
          lang="hi"
          className="poster-hindi mt-16 whitespace-nowrap text-center text-[23vw] leading-none text-haldi 2xl:text-[20rem]"
        >
          घर का खाना
        </p>
        <p className="border-t border-white/20 py-6 pr-20 text-base text-white/75">
          © {new Date().getFullYear()} Ghar Ka Khana. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;
