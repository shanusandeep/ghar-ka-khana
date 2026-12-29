import PageHeader from "@/components/PageHeader";
import PageBand from "@/components/PageBand";
import SiteFooter from "@/components/SiteFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const reasons = [
  ["Authentic home cooking", "Traditional recipes passed down through generations"],
  ["Fresh ingredients", "Only the finest, freshest ingredients in every dish"],
  ["Personalized service", "Customized menus for your specific needs and preferences"],
  ["Reliable delivery", "On-time delivery and professional presentation"],
  ["Local community", "Serving Glen Allen and surrounding areas with pride"],
  ["Affordable excellence", "Premium quality at reasonable prices"],
];

const hours = [
  ["Monday to Friday", "9:00 AM – 8:00 PM"],
  ["Saturday", "10:00 AM – 6:00 PM"],
  ["Sunday", "11:00 AM – 5:00 PM"],
];

const AboutUs = () => (
  <div className="min-h-screen bg-white text-ink">
    <PageHeader showBackButton backTo="/" activeSection="about" />
    <PageBand
      title="Our story"
      hindi="हमारी कहानी"
      surface="bg-rani text-white"
      image="/images/dishes/chhole-bhature.webp"
      imageAlt="Chhole bhature"
    >
      The warmth and flavors of traditional Indian home cooking, for special occasions, corporate
      events and everyday celebrations.
    </PageBand>

    <main>
      <section className="container grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <h2 className="poster text-6xl md:text-8xl">It started with family recipes</h2>
        <div className="max-w-[62ch] space-y-5 text-xl leading-relaxed">
          <p>
            Ghar Ka Khana was born from a simple yet powerful idea: to share the authentic flavors of
            Indian home cooking with our community. What started as a family's passion for traditional
            recipes has grown into a beloved catering service that brings people together through the
            universal language of delicious food.
          </p>
          <p>
            Our journey began in the heart of Glen Allen, Virginia, where we discovered that our
            neighbors craved the same authentic, home-cooked Indian meals that we grew up with. Today,
            we're proud to serve not just food, but memories and traditions that connect families and
            friends.
          </p>
        </div>
      </section>

      <section className="bg-haldi">
        <div className="container py-16 md:py-24">
          <h2 className="poster text-6xl md:text-8xl">Why choose us</h2>
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
            {reasons.map(([title, text]) => (
              <div key={title} className="border-t-2 border-ink py-5">
                <dt className="text-2xl font-bold leading-tight">{title}</dt>
                <dd className="mt-1 text-lg leading-snug">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="poster text-6xl md:text-8xl">Get in touch</h2>
          <p className="mt-5 max-w-[44ch] text-xl leading-snug">
            Discuss your catering needs, place an order, or ask any questions. We're here to help make
            your event special.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/12017131850" target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Order on WhatsApp
            </a>
            <a href="tel:+12017131850" className="btn btn-line">Call (201) 713-1850</a>
          </div>
          <p className="mt-6 text-lg">
            <a href="mailto:gharkakhanarva@gmail.com" className="text-link focus-ring break-words">
              gharkakhanarva@gmail.com
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-bold">Business hours</h3>
          <dl className="mt-4">
            {hours.map(([day, time]) => (
              <div key={day} className="flex justify-between gap-6 border-t border-ink/25 py-4 text-lg">
                <dt>{day}</dt>
                <dd className="text-right font-semibold tabular-nums">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-ink/25 pt-4 text-lg">Glen Allen, Virginia</p>
        </div>
      </section>
    </main>

    <SiteFooter />
    <FloatingWhatsApp />
  </div>
);

export default AboutUs;
