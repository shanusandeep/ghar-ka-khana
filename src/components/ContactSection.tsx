const ContactSection = () => {
  const handleEmailContact = () => {
    const subject = "Catering Inquiry - Ghar Ka Khana";
    const body = `Hello GharKaKhana,

I am interested in your catering services. Please provide me with more information about:

- Available dates
- Menu customization options
- Pricing for my event
- Delivery/setup details

Thank you!

Best regards,`;

    const mailtoLink = `mailto:gharkakhanarva@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="grid lg:grid-cols-2">
      <div className="bg-pudina px-5 py-14 text-white md:px-10 md:py-20">
        <h2 className="poster text-6xl md:text-8xl">WhatsApp us</h2>
        <p className="mt-5 max-w-[36ch] text-xl leading-snug">
          Recommended. Get quick responses and place your order at +1 201 713 1850.
        </p>
        <a
          href="https://wa.me/12017131850"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-white mt-8"
        >
          Start WhatsApp chat
        </a>
        <p className="mt-10 max-w-[40ch] text-lg leading-snug">
          Orders accepted daily. Advance booking recommended.
        </p>
      </div>
      <div className="bg-neel px-5 py-14 text-white md:px-10 md:py-20">
        <h2 className="poster text-6xl md:text-8xl">Email us</h2>
        <p className="mt-5 max-w-[36ch] break-words text-xl leading-snug">
          For detailed inquiries about catering your event, write to gharkakhanarva@gmail.com.
        </p>
        <button onClick={handleEmailContact} className="btn btn-white mt-8">
          Send email
        </button>
        <p className="mt-10 max-w-[40ch] text-lg leading-snug">
          Local delivery available. Contact us for our coverage area.
        </p>
      </div>
    </div>
  );
};

export default ContactSection;
