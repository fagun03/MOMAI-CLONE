import "../styles/housePromise.css";

const promises = [
  {
    no: "01",
    title: "Singular Stones",
    text: "We hand-select every diamond and gemstone from trusted houses — no compromise, no shortcuts."
  },
  {
    no: "02",
    title: "Hand Crafted",
    text: "Forty master artisans. No automation in the setting room. Each piece bears their touch."
  },
  {
    no: "03",
    title: "Conflict Free",
    text: "Fully traceable provenance. Kimberley Process certified. Recycled precious metals."
  },
  {
    no: "04",
    title: "Lifetime Care",
    text: "Complimentary cleaning, resizing, and re-polishing — for the lifetime of every Momai piece."
  }
];

export default function HousePromise() {
  return (
    <section className="promise">

      <div className="promise-container">

        <span className="promise-label">
          THE HOUSE PROMISE
        </span>

        <h2 className="promise-title">
          Four <em>unbreakable</em> commitments
          <br />
          behind every Momai piece.
        </h2>

        <div className="promise-grid">

          {promises.map((item) => (

            <div className="promise-card" key={item.no}>

              <div className="promise-line"></div>

              <span className="promise-no">
                {item.no}
              </span>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}