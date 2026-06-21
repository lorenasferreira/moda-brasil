import heroImage from "../assets/images/hero-bikini.jpg";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImage} alt="Mulher usando biquíni na praia" />

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="brand-small">MODA PRAIA</p>
        <span className="brand-luxe">BRASIL</span>

        <h2>
          Biquínis brasileiros feitos para <br />
          celebrar confiança, beleza e verão
        </h2>

        <a className="hero-button" href="#">
          COMPRAR PELO WHATSAPP
        </a>
      </div>
    </section>
  );
}

export default Hero;
