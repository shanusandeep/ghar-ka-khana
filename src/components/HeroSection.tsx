import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MENU_CATEGORIES } from "@/lib/menuCategories";

const HeroSection = () => {
  // Opens on Main course: butter chicken on haldi yellow
  const [active, setActive] = useState(1);
  const current = MENU_CATEGORIES[active];

  const scrollToMenu = () => {
    document.getElementById("menu-heading")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={`stage relative overflow-hidden ${current.surface}`}>
      <div className="container relative flex flex-col pt-10 md:pt-14 lg:min-h-[min(calc(100svh-10.5rem),46rem)] lg:justify-center lg:py-8">
        <div className="relative z-10 lg:w-[46%]">
          <h1 className="poster text-[clamp(4.5rem,11.5vw,11rem)] lg:text-[min(11.5vw,17svh,11rem)]">
            <span className="block">Home-style </span>
            <span className="block">Indian </span>
            <span className="block">catering</span>
          </h1>
          <p className="mt-7 max-w-[34ch] text-xl leading-snug md:text-2xl md:leading-snug">
            Traditional recipes, cooked fresh daily in Glen Allen. Local pickup and delivery.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/todays-menu" className="btn btn-ink">
              Today's menu
            </Link>
            <button onClick={scrollToMenu} className="btn btn-line">
              Full menu
            </button>
            <a
              href="https://chat.whatsapp.com/DT2GAo2yfrJFRpCv6EMBbW"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link focus-ring px-2 py-3 text-lg"
            >
              Join our WhatsApp group
            </a>
          </div>
        </div>

        {/* The plate */}
        <div className="relative mt-8 h-[56vw] sm:h-[48vw] lg:absolute lg:inset-y-0 lg:right-[-9%] lg:mt-0 lg:h-auto lg:w-[60%]">
          {MENU_CATEGORIES.map((c, i) => (
            <img
              key={c.name}
              src={c.hero.image}
              alt={i === active ? c.hero.name : ""}
              aria-hidden={i !== active}
              data-active={i === active}
              className="stage-plate plate absolute inset-0 m-auto max-h-full w-full object-contain"
            />
          ))}
          <Link
            to={current.route}
            className="focus-ring absolute bottom-1 right-0 z-10 inline-flex items-center gap-2 py-2 text-lg font-semibold lg:bottom-10 lg:right-[17%] lg:text-xl"
          >
            <span className="underline decoration-2 underline-offset-4">{current.hero.name}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Colour tabs */}
      <div className="grid grid-cols-5" role="group" aria-label="Preview a dish from each part of the menu">
        {MENU_CATEGORIES.map((c, i) => (
          <button
            key={c.name}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`${c.surface} relative flex h-16 items-center justify-center text-base font-semibold sm:text-xl md:h-24 md:text-2xl focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current`}
          >
            <span
              className={`border-b-[3px] leading-tight transition-colors ${
                i === active ? "border-current" : "border-transparent"
              }`}
            >
              {c.short}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
