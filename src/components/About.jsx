import "./About.css";
import portfoliopic from '../../public/images/Screenshot 2026-12-04 104231.png'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h2>
          ABOUT <span>ME.</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-image">
          <img src={portfoliopic} alt="Vasu Bansal" />
        </div>

        <div className="about-content">
          <h3>
            Hello! I'm <span>Vasu Bansal</span>
          </h3>

          <p>
            I am a passionate Full Stack Development learner interested in
            building modern, responsive and interactive web applications.
          </p>

          <p>
            I enjoy working with frontend technologies like React.js,
            JavaScript, HTML and CSS. I am also exploring backend development
            using Node.js, Express.js and MongoDB.
          </p>

          <p>
            I believe in learning by building practical projects and
            continuously improving my development skills.
          </p>

          <a href="#projects" className="about-btn">
            RESUME →
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
