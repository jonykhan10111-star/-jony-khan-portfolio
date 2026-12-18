export function Testimonials() {
  return (
    <section className="testimonials-section scroll-reveal" id="testimonials">
      <div className="testimonials-container">

        <div className="testimonials-heading">
          <p>WHY CHOOSE ME</p>
          <h2>
           Professional <span className="gradient-text">Values</span>
          </h2>
          <span>
            My commitment to quality, communication and professional growth.
          </span>
        </div>

        <div className="testimonials-grid">

          <div className="testimonial-card">
            <div className="testimonial-icon">✦</div>
            <h3>Quality-Driven Development</h3>
            <p>
              I focus on building clean, responsive and user-friendly
              interfaces with attention to detail.
            </p>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-icon">✦</div>
            <h3>Client-Focused Approach</h3>
            <p>
              I believe in understanding project requirements and
              creating solutions that align with project goals.
            </p>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-icon">✦</div>
            <h3>Reliable Communication</h3>
            <p>
              I value clear communication, project updates and
              understanding feedback throughout the work.
            </p>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-icon">✦</div>
            <h3>Continuous Improvement</h3>
            <p>
              I continuously improve my frontend development skills
              and explore modern web technologies.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Testimonials;