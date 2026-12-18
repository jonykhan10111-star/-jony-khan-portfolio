import {
  Code2,
  Lightbulb,
  Rocket,
  BookOpen,
  Target,
  GraduationCap,
} from "lucide-react";

function About() {
  return (
    <section className="about-section scroll-reveal" id="about">

      <div className="about-container">

        {/* Section Heading */}
        <div className="about-heading">
          <span className="about-label">GET TO KNOW ME</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about who I am
            and what I love to build.
          </p>
        </div>

        {/* About Content */}
        <div className="about-content">

          {/* Left Side */}
          <div className="about-text">

            <h3>
              I'm Jony Khan, a Frontend Developer
              passionate about the web.
            </h3>

            <p>
              I enjoy creating modern, responsive,
              and user-friendly web interfaces.
              My focus is on turning ideas into
              meaningful digital experiences.
            </p>

            <p>
              My journey in web development started
              with learning the fundamentals of HTML,
              CSS, and JavaScript. I gradually moved
              into React and TypeScript to build more
              structured and interactive applications.
            </p>

            <p>
              I believe in continuous learning,
              writing clean code, solving problems,
              and improving through practical projects.
            </p>

            {/* About Highlights */}
            <div className="about-highlights">

              <div className="about-highlight">
                <Code2 size={22} />
                <div>
                  <h4>Clean Code</h4>
                  <span>Readable and maintainable code</span>
                </div>
              </div>

              <div className="about-highlight">
                <Lightbulb size={22} />
                <div>
                  <h4>Creative Thinking</h4>
                  <span>Turning ideas into interfaces</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="about-journey">

            <div className="journey-heading">
              <BookOpen size={22} />
              <h3>My Developer Journey</h3>
            </div>

            {/* Journey Item 1 */}
            <div className="journey-item">

              <div className="journey-icon">
                <GraduationCap size={20} />
              </div>

              <div className="journey-details">
                <span className="journey-number">
                  STEP 01
                </span>

                <h4>Learning the Fundamentals</h4>

                <p>
                  Started with HTML, CSS, and JavaScript
                  to understand how websites work.
                </p>
              </div>

            </div>

            {/* Journey Item 2 */}
            <div className="journey-item">

              <div className="journey-icon">
                <Code2 size={20} />
              </div>

              <div className="journey-details">
                <span className="journey-number">
                  STEP 02
                </span>

                <h4>Modern Frontend Development</h4>

                <p>
                  Expanded my skills with React,
                  TypeScript, and reusable components.
                </p>
              </div>

            </div>

            {/* Journey Item 3 */}
            <div className="journey-item">

              <div className="journey-icon">
                <Target size={20} />
              </div>

              <div className="journey-details">
                <span className="journey-number">
                  STEP 03
                </span>

                <h4>Building Practical Projects</h4>

                <p>
                  Applying my knowledge by developing
                  responsive and interactive projects.
                </p>
              </div>

            </div>

            {/* Journey Item 4 */}
            <div className="journey-item">

              <div className="journey-icon">
                <Rocket size={20} />
              </div>

              <div className="journey-details">
                <span className="journey-number">
                  STEP 04
                </span>

                <h4>Growing as a Developer</h4>

                <p>
                  Continuously improving my frontend
                  skills and preparing for real-world
                  development challenges.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Message */}
        <div className="about-bottom">
          <Lightbulb size={22} />

          <p>
            My goal is simple: Keep learning,
            keep building, and create digital
            experiences that make a difference.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;