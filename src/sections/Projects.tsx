import {
  ExternalLink,
  ArrowUpRight,
  FolderOpen,
  /*Github,*/
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Bookly",
    category: "Appointment Booking Platform",
    description:
      "A modern appointment booking frontend with dashboard layouts, role-based navigation, and interactive booking management.",
    image: "/images/bookly.png",
    technologies: ["React", "TypeScript", "CSS", "React Router"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: "Online Shopping Interface",
    description:
      "A responsive shopping interface featuring product cards, product details, category browsing, and modern UI components.",
    image: "/images/ecommerce.png",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 3,
    title: "Admin Dashboard",
    category: "Dashboard Application",
    description:
      "A clean dashboard interface with statistics cards, data presentation, navigation, and reusable frontend components.",
    image: "/images/dashboard.png",
    technologies: ["React", "TypeScript", "CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

function Projects() {
  return (
    <section className="projects-section scroll-reveal" id="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <div className="projects-heading">
          <span className="projects-label">
            MY RECENT WORK
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A selection of projects showcasing my
            frontend development skills and creativity.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className={`project-card ${
                project.featured ? "project-featured" : ""
              }`}
              key={project.id}
            >

              {/* Project Image */}
              <div className="project-image-wrapper">

                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="project-image"
                />

                <div className="project-image-overlay">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <ExternalLink size={23} />
                  </a>
                </div>

              </div>

              {/* Project Information */}
              <div className="project-content">

                <div className="project-category">
                  <FolderOpen size={15} />
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="project-links">

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                  >
                    Live Demo
                    <ArrowUpRight size={17} />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                    aria-label={`View ${project.title} source code`}
                  >
                    {/*<Github size={19} />*/}
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Link */}
        <div className="projects-bottom">

          <p>
            Interested in seeing more of my work?
          </p>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore GitHub
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;