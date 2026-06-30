import "../styles/atelier.css";

import atelier1 from "../assets/images/atelier1.jpg";
import atelier2 from "../assets/images/atelier2.jpg";

function Atelier() {
  return (
    <section className="atelier">

      <div className="atelier-container">

        {/* Top Row */}

        <div className="atelier-top">

          <div className="atelier-image left">
            <div className="atelier-glow"></div>
            <img src={atelier1} alt="" />
          </div>

          <div className="atelier-content">

            <p className="atelier-label">
              THE ATELIER
            </p>

            <h2 className="atelier-title">
              Designed in <br />
              <em>conversation</em>, made <br />
              by hand.
            </h2>

            <p className="atelier-text">
              Every Momai commission begins with a private session at our
              studio. We listen, sketch, and translate what you carry in
              mind into a physical object — a sketch becomes a CAD,
              the CAD becomes wax, and wax becomes the piece you'll
              wear for life.
            </p>

            <div className="atelier-stats">

              <div className="stat">
                <h3>40+</h3>
                <span>MASTER ARTISANS</span>
              </div>

              <div className="stat">
                <h3>120h</h3>
                <span>AVERAGE CRAFTING TIME</span>
              </div>

              <div className="stat">
                <h3>∞</h3>
                <span>LIFETIME CARE</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Image */}

        <div className="atelier-bottom">

          <div className="atelier-image right">
            <div className="atelier-glow"></div>
            <img src={atelier2} alt="" />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Atelier;