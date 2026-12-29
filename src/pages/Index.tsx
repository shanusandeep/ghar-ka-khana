import { useEffect, useRef, useState } from "react";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import HorizontalReviews from "@/components/HorizontalReviews";
import { GlobalSearchButton } from "@/components/GlobalSearchButton";
import HamburgerMenu from "@/components/HamburgerMenu";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SiteFooter from "@/components/SiteFooter";
import { MENU_CATEGORIES } from "@/lib/menuCategories";
import PageHeader from "@/components/PageHeader";
import { Helmet } from "react-helmet";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const [activeSection, setActiveSection] = useState("menu");
  const contactSectionRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const scrollToContact = () => {
    setActiveSection("contact");
    setTimeout(() => {
      contactSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToMenu = () => {
    setActiveSection("menu");
    setTimeout(() => {
      const menuSection = document.getElementById('menu-heading');
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  // Structured data for Google Rich Results
  // The contact panel replaces the menu higher up the page, so bring it into view
  useEffect(() => {
    if (activeSection === "contact") {
      contactSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeSection]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Ghar Ka Khana",
    "image": "https://gharkakhanaonline.com/og-image.svg",
    "description": "Authentic home-style Indian catering service in Glen Allen. Fresh ingredients and traditional recipes for all occasions.",
    "@id": "https://gharkakhanaonline.com",
    "url": "https://gharkakhanaonline.com",
    "telephone": "+1-201-713-1850",
    "servesCuisine": "Indian",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "VA",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "addressRegion": "Glen Allen"
    },
    "potentialAction": {
      "@type": "OrderAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://wa.me/12017131850",
        "inLanguage": "en-US",
        "actionPlatform": [
          "http://schema.org/WhatsApp"
        ]
      },
      "deliveryMethod": [
        "http://purl.org/goodrelations/v1#DeliveryModePickUp"
      ]
    }
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white text-ink">
        <PageHeader activeSection={activeSection} onMenuClick={scrollToMenu} />
        <HeroSection />

        <main>
          {activeSection === "menu" && (
            <section aria-labelledby="menu-heading">
              <div className="container py-14 md:py-20">
                <h2 id="menu-heading" className="poster scroll-mt-28 text-6xl md:text-8xl">
                  What would you like to eat?
                </h2>
                <p className="mt-4 max-w-[46ch] text-xl leading-snug text-ink/80">
                  Pick a category to see every dish with prices.
                </p>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
                {MENU_CATEGORIES.map((category, i) => (
                  <li
                    key={category.name}
                    className={i < 2 ? "lg:col-span-3" : i === 4 ? "md:col-span-2" : "lg:col-span-2"}
                  >
                    <CategoryCard category={category} wide={i < 2} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {activeSection === "contact" && (
            <div ref={contactSectionRef} className="scroll-mt-20">
              <ContactSection />
            </div>
          )}

          <HorizontalReviews />

          {activeSection === "menu" && (
            <section aria-labelledby="catering-heading" className="overflow-hidden bg-haldi text-ink">
              <div className="container grid gap-10 pt-16 md:pt-24 lg:grid-cols-2 lg:gap-16">
                <div>
                  <h2 id="catering-heading" className="poster text-6xl md:text-8xl">
                    Party and catering orders
                  </h2>
                  <p className="mt-5 max-w-[42ch] text-xl leading-snug">
                    Planning a special event? We cater parties, celebrations and gatherings.
                    Message us with your requirements for a custom quote.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/12017131850?text=${encodeURIComponent(
                        "Hi! I'm interested in party/catering services. Could you please provide more details?",
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ink"
                    >
                      Get a catering quote
                    </a>
                    <button onClick={() => setActiveSection("contact")} className="btn btn-line">
                      Contact us
                    </button>
                  </div>
                </div>

                <dl className="self-end">
                  {[
                    ["Birthday parties", "Make celebrations memorable with our authentic flavors"],
                    ["Wedding events", "Traditional dishes for your special day"],
                    ["Corporate events", "Professional catering for business gatherings"],
                  ].map(([title, text]) => (
                    <div key={title} className="border-t-2 border-ink py-5">
                      <dt className="text-2xl font-bold leading-tight md:text-3xl">{title}</dt>
                      <dd className="mt-1 text-lg leading-snug">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* The spread: a table edge running off both sides */}
              <div className="mt-14 flex items-end justify-center" aria-hidden="true">
                {["dal-makhni", "chicken-biryani", "chhole-bhature", "gajar-ka-halwa"].map((d, i) => (
                  <img
                    key={d}
                    src={`/images/dishes/${d}.webp`}
                    alt=""
                    loading="lazy"
                    className={`plate w-[46vw] max-w-none shrink-0 translate-y-[18%] md:w-[29vw] ${i ? "-ml-[3vw]" : ""}`}
                  />
                ))}
              </div>
            </section>
          )}
        </main>

        <SiteFooter onMenuClick={scrollToMenu} />
        <FloatingWhatsApp revealOnScroll />
      </div>
    </>
  );
};

export default Index;
