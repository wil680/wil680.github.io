import "./projects.css";
import { FaGithub } from "react-icons/fa";
import { FiLayers } from "react-icons/fi";

interface Project {
  name: string;
  description: string;
  technology: string;
  github: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      name: "ReTell",
      description:
        "An incident response platform that turns scattered Sentry alerts, GitHub activity and Slack threads into a single live timeline, tracing each outage from the code change that caused it to the finished postmortem.",
      technology: "Go, React, PostgreSQL",
      github: "https://github.com/wil680/retell",
    },
    {
      name: "Triage",
      description:
        "Collaborative feedback API for collecting and voting on product ideas, with JWT authentication and per-company data isolation.",
      technology: "Java, Spring Boot, PostgreSQL",
      github: "https://github.com/wil680/triage",
    },
    {
      name: "Texas Hold’em Game Engine",
      description:
        "Poker engine with modular OOP design, state machine game flow, and optimized hand evaluation using rank lookup tables.",
      technology: "C++",
      github: "https://github.com/wil680/poker-engine",
    },
  ];

  return (
    <div id="projects">
      <div className="subsection">
        <h2 className="subsection-title">Projects</h2>
        <div className="project-container">
          {projects.map((project, index) => (
            <div className="project" key={index}>
              <div className="project-content">
                <div className="project-heading">
                  <FiLayers size={24}></FiLayers>
                  <a href={project.github} target="_blank">
                    <FaGithub size={20} />
                  </a>
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
                <p className="project-tech">{project.technology}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
