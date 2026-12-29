import { Link } from "react-router-dom";
import Toronto from "../assets/toronto.png";

export default function About() {
  return (
    <div id="about">
      <div className="about-text">
        <h2 className="about-title">About me</h2>
        <p>
          I’m a 2A Computer Engineering student at the{" "}
          <a href="https://uwaterloo.ca/" target="_blank">
            <span className="highlight">University of Waterloo</span>
          </a>{" "}
          with a growing interest in software engineering.
        </p>
        <p>
          I’m currently working in full-stack development and interested in
          machine learning. Outside of work, I enjoy playing poker, binge
          watching Netflix, and playing the piano.
        </p>
        <Link to="/projects" className="highlight">
          See my projects →
        </Link>
      </div>
      <img
        src={Toronto}
        alt="Toronto skyline at night"
        className="about-image"
      />
    </div>
  );
}
