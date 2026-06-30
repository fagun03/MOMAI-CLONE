import React from "react";
import "../styles/quote.css";

export default function Quote() {
  return (
    <section className="quote-section">
      <div className="quote-glow quote-glow-top-left"></div>
      <div className="quote-glow quote-glow-top-right"></div>
      <div className="quote-glow quote-glow-bottom-center"></div>

      <div className="quote-content">
        <p className="quote-text">
          <span className="quote-mark">"</span>A jewel is not <em>made</em>. It is{" "}
          <br />
          <em>remembered</em> into being.<span className="quote-mark">"</span>
        </p>
        <p className="quote-attribution">
          <span className="quote-dash">—</span> THE MOMAI ATELIER
        </p>
      </div>
    </section>
  );
}
