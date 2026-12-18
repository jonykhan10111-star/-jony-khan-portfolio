
import {
  Code2,
  Smartphone,
  Palette,
  Gauge,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building modern and interactive user interfaces using React, TypeScript and JavaScript.",
    icon: Code2,
    tags: ["React", "TypeScript", "JavaScript"],
  },
  {
    number: "02",
    title: "Responsive Web Design",
    description:
      "Creating responsive layouts that work smoothly across mobile, tablet and desktop devices.",
    icon: Smartphone,
    tags: ["CSS", "Tailwind CSS", "Responsive UI"],
  },
  {
    number: "03",
    title: "UI Implementation",
    description:
      "Turning design concepts into clean, reusable and functional frontend components.",
    icon: Palette,
    tags: ["UI Design", "Components", "Layouts"],
  },
  {
    number: "04",
    title: "Website Optimization",
    description:
      "Improving frontend performance, usability and overall user experience.",
    icon: Gauge,
    tags: ["Performance", "UX", "Clean Code"],
  },
];

export default function Services() {
  return (
    <section className="services-section scroll-reveal" id="services">
      <div className="services-container">
        <div className="services-heading">
          <span className="services-label">WHAT I CAN DO</span>

          <h2>
            Services I <span>Offer.</span>
          </h2>

          <p>
            I focus on building modern, responsive and user-friendly
            frontend experiences.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span>{service.number}</span>

                  <div className="service-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="service-card-arrow">
                  <ArrowUpRight size={20} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
