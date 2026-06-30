import "../styles/collections.css";

import img1 from "../assets/images/collection1.webp";
import img2 from "../assets/images/collection2.png";
import img3 from "../assets/images/collection3.png";
import img4 from "../assets/images/collection4.png";

function Collections() {
  return (
    <section className="collections">

      <div className="collections-top">

        <div className="collection-tag">
          THE COLLECTIONS
        </div>

        <div className="collections-heading">

          <h2>
            Made to be <em>remembered</em>
          </h2>

          <p>
            Curated chapters of our atelier. Each piece is
            signed, numbered, and accompanied by a certificate
            of provenance.
          </p>

        </div>

      </div>

      <div className="collections-grid">

        {/* Card 1 */}

        <a href="/" className="collection-card large">

          <img src={img1} alt="" />

          <div className="overlay">

  {/* Top Number */}
  <div className="card-number">
    01 · DIAMOND
  </div>

  {/* Bottom Content */}
  <div className="card-content">

    <div className="card-category">
      DIAMOND PENDANTS
    </div>

    <h3>The Eternal</h3>

    <div className="discover-link">
      <span>DISCOVER</span>
      <span className="arrow">→</span>
    </div>

  </div>

</div>

        </a>

        {/* Card 2 */}

        <a href="/" className="collection-card">

          <img src={img2} alt="" />

          <div className="overlay">

  {/* Top Number */}
  <div className="card-number">
    02 · BRIDAL
  </div>

  {/* Bottom Content */}
  <div className="card-content">

    <div className="card-category">
      ENGAGEMENT RINGS
    </div>

    <h3>Promise</h3>

    <div className="discover-link">
      <span>DISCOVER</span>
      <span className="arrow">→</span>
    </div>

  </div>

</div>

        </a>

        {/* Card 3 */}

        <a href="/" className="collection-card">

          <img src={img3} alt="" />

          <div className="overlay">

  {/* Top Number */}
  <div className="card-number">
    03 · EARRINGS
  </div>

  {/* Bottom Content */}
  <div className="card-content">

    <div className="card-category">
      LUXURY EARRINGS
    </div>

    <h3>Aurora</h3>

    <div className="discover-link">
      <span>DISCOVER</span>
      <span className="arrow">→</span>
    </div>

  </div>

</div>

        </a>

        {/* Card 4 */}

        <a href="/" className="collection-card wide">

          <img src={img4} alt="" />

          <div className="overlay">

  {/* Top Number */}
  <div className="card-number">
    04 · WRIST
  </div>

  {/* Bottom Content */}
  <div className="card-content">

    <div className="card-category">
      GOLD BRACELETS
    </div>

    <h3>Heritage</h3>

    <div className="discover-link">
      <span>DISCOVER</span>
      <span className="arrow">→</span>
    </div>

  </div>

</div>

        </a>

      </div>

    </section>
  );
}

export default Collections;