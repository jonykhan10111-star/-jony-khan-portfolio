import {
  Code2,
  Layout,
  Layers,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Fundamentals",
    description: "Building the foundation of modern websites.",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Frontend Frameworks",
    description: "Creating interactive and scalable interfaces.",
    icon: Layers,
    skills: ["React", "TypeScript"],
  },
  {
    title: "Styling & UI",
    description: "Designing responsive and user-friendly interfaces.",
    icon: Layout,
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Development Tools",
    description: "Tools I use in my development workflow.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Vite", "npm"],
  },
];

function Skills() {
  return (
    <section className="skills-section scroll-reveal" id="skills">
      <div className="skills-container">

        {/* Section Heading */}
        <div className="skills-heading">
          <span className="skills-label">
            MY TECHNICAL EXPERTISE
          </span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            The technologies and tools I use to build
            modern frontend experiences.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                className="skill-card"
                key={category.title}
              >
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <span className="skill-count">
                    {category.skills.length} Skills
                  </span>
                </div>

                <h3>{category.title}</h3>

                <p className="skill-description">
                  {category.description}
                </p>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      <CheckCircle2 size={14} />
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="skills-bottom">
          <div className="skills-bottom-icon">
            <Code2 size={24} />
          </div>

          <div>
            <h3>Always Learning, Always Improving</h3>

            <p>
              I continuously explore new technologies
              and improve my frontend development skills
              through practical projects.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;