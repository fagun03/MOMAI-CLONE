import React from "react";
import "../styles/gallery.css";

const galleryItems = [
  {
    id: 1,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-tennis-Dj_IFeon.jpg",
    title: "Eternity Tennis Bracelet",
    subtitle: "PLATINIUM · 4.2CT",
  },
  {
    id: 2,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-pearl-Br2nSQzJ.jpg",
    title: "South Sea Strand",
    subtitle: "AKOYA · DIAMOND CLASP",
  },
  {
    id: 3,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-ruby-D8UX5eZw.jpg",
    title: "Rose Tear Pendant",
    subtitle: "ROSE GOLD · RUBY",
  },
  {
    id: 4,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/collection-wedding-BzEsg7tM.jpg",
    title: "Bridal Suite",
    subtitle: "SIX-STONE  STUDY",
  },
  {
    id: 5,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-emerald-CGu9norm.jpg",
    title: "Verdant Cocktail Ring",
    subtitle: "18k GOLD · EMERALD",
  },
  {
    id: 6,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-sapphire-DuOU1AwN.jpg",
    title: "Royal Sapphire Halo",
    subtitle: "PLATINIUM · 6CT",
  },
  {
    id: 7,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/gallery-eternity-DekEIV6J.jpg",
    title: "Baguette Eternity Band",
    subtitle: "PLATINUM ",
  },
  {
    id: 8,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/collection-diamond-EGZBykEn.jpg",
    title: "Crown Solitaire",
    subtitle: "PLATINIUM DIAMOND",
  },
  {
    id: 9,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/lifestyle-CqRVVE0c.jpg",
    title: "Maison Editorial",
    subtitle: "ATELIER 2025",
  },
  {
    id: 10,
    src: "https://momai-gems-digital-exhibition.lovable.app/assets/diamond-macro-C3uQVf3W.jpg",
    title: "The Solitaire Study",
    subtitle: "BRILLIANT CUT",
  },
];

export default function Gallery() {
  return (
    <section className="gallery-section">
      {/* Header */}
      <div className="gallery-header">
        <p className="gallery-eyebrow">THE GALLERY</p>
        <h2 className="gallery-title">
          A private <em>archive</em>
        </h2>
        <p className="gallery-description">
          Selected pieces from our commissions and house
          <br />
          collection — diamonds, sapphires, emeralds, pearls, gold.
        </p>
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div className="gallery-item" key={item.id}>
            <img src={item.src} alt={item.title} className="gallery-img" />
            <div className="gallery-overlay">
              <div className="gallery-overlay-content">
                <span className="gallery-item-title">{item.title}</span>
                <span className="gallery-item-subtitle">{item.subtitle}</span>
              </div>
              <span className="gallery-arrow">→</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="gallery-cta-wrap">
        <button className="gallery-cta-btn">COMMISSION YOUR OWN &nbsp;→</button>
      </div>
    </section>
  );
}
