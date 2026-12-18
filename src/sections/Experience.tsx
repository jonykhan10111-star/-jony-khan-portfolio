import {
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Code2,
  GitBranch,
  Rocket,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    icon: Code2,
    title: "Frontend Development Learning",
    type: "Technical Learning",
    description:
      "Developed practical knowledge of HTML, CSS, JavaScript, React, and TypeScript through structured learning and hands-on practice.",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
  },
  {
    icon: GitBranch,
    title: "Frontend Project Development",
    type: "Practical Experience",
    description:
      "Practiced building reusable components, responsive interfaces, application layouts, and interactive frontend features.",
    skills: ["React", "TypeScript", "Git", "GitHub"],
  },
  {
    icon: Rocket,
    title: "Deployment Practice",
    type: "Development Workflow",
    description:
      "Practiced Git-based workflows and deploying frontend projects using modern hosting platforms.",
    skills: ["Git", "GitHub", "Vercel", "Netlify"],
  },
];

const achievements = [
  {
    icon: Code2,
    title: "Frontend Technologies",
    description:
      "Developed practical knowledge of modern frontend technologies.",
  },
  {
    icon: GitBranch,
    title: "Git & GitHub",
    description:
      "Practiced version control, repositories, commits, and project management.",
  },
  {
    icon: Rocket,
    title: "Deployment Practice",
    description:
      "Practiced publishing frontend projects to the web.",
  },
];

function Experience() {
  return (
    <section className="experience-section scroll-reveal" id="experience">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="experience-heading">
          <span className="experience-label">
            MY PROFESSIONAL JOURNEY
          </span>

          <h2>
            Experience & <span>Education</span>
          </h2>

          <p>
            My learning journey, practical experience,
            and development milestones.
          </p>
        </div>

        {/* Experience and Education Layout */}
        <div className="experience-grid">

          {/* Experience Column */}
          <div className="experience-column">

            <div className="experience-column-heading">
              <BriefcaseBusiness size={23} />
              <h3>Experience</h3>
            </div>

            <div className="experience-timeline">

              {experiences.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="experience-item"
                    key={item.title}
                  >
                    <div className="experience-icon">
                      <Icon size={21} />
                    </div>

                    <div className="experience-card">
                      <span className="experience-type">
                        {item.type}
                      </span>

                      <h4>{item.title}</h4>

                      <p>{item.description}</p>

                      <div className="experience-tags">
                        {item.skills.map((skill) => (
                          <span key={skill}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}

            </div>
          </div>

          {/* Education Column */}
          <div className="education-column">

            <div className="experience-column-heading">
              <GraduationCap size={23} />
              <h3>Education & Learning</h3>
            </div>

            <article className="education-card">

              <div className="education-icon">
                <BookOpen size={24} />
              </div>

              <span className="education-type">
                SELF-DIRECTED LEARNING
              </span>

              <h4>Frontend Development</h4>

              <p>
                Focused on learning modern frontend
                development through structured study,
                coding practice, and practical projects.
              </p>

              <div className="education-topics">
                <span>Web Fundamentals</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>TypeScript</span>
                <span>Responsive Design</span>
              </div>

            </article>

            {/* Learning Philosophy */}
            <div className="learning-card">
              <div className="learning-card-icon">
                <GraduationCap size={22} />
              </div>

              <div>
                <h4>Continuous Learning</h4>

                <p>
                  Improving technical knowledge through
                  consistent practice and project building.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Achievements */}
        <div className="achievements-section">

          <div className="achievements-heading">
            <Trophy size={23} />

            <h3>My Achievements</h3>
          </div>

          <div className="achievements-grid">

            {achievements.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="achievement-card"
                  key={item.title}
                >
                  <div className="achievement-icon">
                    <Icon size={23} />
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  <CheckCircle2
                    className="achievement-check"
                    size={19}
                  />
                </article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;