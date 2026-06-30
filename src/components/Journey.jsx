import "../styles/journey.css";


import journey1 from "../assets/images/journey1.jpg";
import journey2 from "../assets/images/journey2.jpg";
import journey3 from "../assets/images/journey3.jpg";
import journey4 from "../assets/images/journey4.jpg";
import journey5 from "../assets/images/journey5.jpg";
import journey6 from "../assets/images/journey6.jpg";
import journey7 from "../assets/images/journey7.jpg";


const journeySteps = [
  {
    number: "01",
    title: "Sketch",
    description:
      "A whispered idea, drawn by hand in graphite on cotton paper. Every commission begins with a private session at our studio.",
    image: journey1,
  },
  {
    number: "02",
    title: "Stone Selection",
    description:
      "We source single, exceptional gems — diamonds, sapphires, emeralds — never assemblages. Every stone is certified and conflict-free.",
    image: journey2,
  },
  {
    number: "03",
    title: "CAD Design",
    description:
      "Millimetric precision meets the romance of the original sketch. You approve every angle before a single gram of gold is cast.",
    image: journey3,
  },
  {
    number: "04",
    title: "Wax Model",
    description:
      "The first physical breath of the piece. Carved, weighed, refined — held in the palm before it ever sees metal.",
    image: journey4,
  },
  {
    number: "05",
    title: "Hand Crafting",
    description:
      "Setters and goldsmiths build the piece the slow, classical way. No automation in the setting room — only decades of skill.",
    image: journey5,
  },
  {
    number: "06",
    title: "Polishing",
    description:
      "Twenty stages of finishing. Each surface earns its mirror. Every prong, its precise pressure on the stone.",
    image: journey6,
  },
  {
    number: "07",
    title: "Final Piece",
    description:
      "Signed, numbered, certified. Presented in the Momai vault box with the original sketch and a lifetime of care.",
    image: journey7,
  },
];
  

function Journey() {
  return (
    <>
      {/* Blank Space Above */}
      <div style={{ height: "50px", background: "#fff" }}></div>

      <section className="journey-section">

        <div className="journey-container">

          {/* Heading */}

          <div className="journey-heading">

            <p className="journey-label">
              THE JOURNEY OF A JEWEL
            </p>

            <h2 className="journey-title">
              Seven steps from <br />
              <em>whisper</em> to wearable.
            </h2>

            <p className="journey-intro">
              Each Momai piece is the product of months of craft.
              We document every stage so you can witness your jewel
              come into being.
            </p>

          </div>

          {/* Steps */}

          {journeySteps.map((step, index) => (

            <div
              className={`journey-step ${
                index % 2 !== 0 ? "reverse" : ""
              }`}
              key={index}
            >

              {/* Image */}

              <div className="journey-image">

                

                <img src={step.image} alt={step.title} />

              </div>

              {/* Text */}

              <div className="journey-content">

                <div className="journey-step-number">

                  <span className="number">
                    {step.number}
                  </span>

                  <span className="small">
                    STEP {index + 1} / 7
                  </span>

                </div>

                <h3>{step.title}</h3>

                <div className="journey-line"></div>

                <p>{step.description}</p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Blank Space Below */}

      

    </>
  );
}

export default Journey;