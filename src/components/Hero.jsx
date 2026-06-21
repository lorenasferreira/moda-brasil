import heroImage from "../assets/images/hero-bikini.jpg";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImage} alt="Woman wearing Brazilian bikini at the beach" />

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="brand-small">LITORAL</p>
        <span className="brand-luxe">LUXE</span>

        <h2>
          Brazilian bikinis made to <br />
          celebrate confidence and <br />
          summer
        </h2>

        <a className="hero-button" href="#">
          SHOP VIA WHATSAPP
        </a>
      </div>
    </section>
  );
}

export default Hero;
