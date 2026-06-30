import "../styles/hero.css";
import heroImg from "../assets/images/mainring.png";
import { useEffect, useState } from "react";

function Hero() {

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  // Panel becomes lighter while scrolling
  const panelOpacity = Math.max(0.25, 1 - scrollY / 900);

  const panelBrightness = 1 + scrollY / 1800;

  return (

    <section className="hero">

      {/* Background Words */}

      <div
        className="bg-word bg-top"
        style={{
          transform: `translate(-50%, ${scrollY * 0.12}px)`
        }}
      >
        Momai
      </div>

      <div
        className="bg-word bg-bottom"
        style={{
          transform: `translate(-50%, ${scrollY * 0.08}px)`
        }}
      >
        Gems
      </div>


      {/* Top Labels */}

      <div className="hero-top">

        <span>EST. BESPOKE ATELIER</span>

        <span>N°001 — SOLITAIRE ETERNAL</span>

        <span>CRAFTED BEYOND TIME</span>

      </div>


      {/* Hero Content */}

      <div className="hero-main">

        {/* LEFT */}

        <div className="hero-left">

          <h2>
            Every Jewel Has A Story.
          </h2>

          <p>
            Bespoke jewellery that becomes part of your
            legacy — shaped by hand, finished to
            perfection.
          </p>

        </div>


        {/* CENTER */}

        <div className="hero-center">

          <div
            className="ring-card"
            style={{
              opacity: panelOpacity,
              filter: `brightness(${panelBrightness})`,
              transform: `translateY(${scrollY * 0.12}px)`
            }}
          >

            <img
              src={heroImg}
              alt="Ring"
            />

            </div>

            <div className="hero-buttons">

            <button className="btn-primary">
                EXPLORE COLLECTION →
            </button>

            <button className="btn-secondary">
                DESIGN YOUR OWN
            </button>

        </div>


          

        </div>


        {/* RIGHT */}

        <div className="hero-right">

          <span>

            ATELIER — BY APPOINTMENT

          </span>

          <p>

            studio@momaigems.com

          </p>

        </div>

      </div>

    </section>

  );
}

export default Hero;