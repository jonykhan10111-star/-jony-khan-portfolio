import { useState, type ChangeEvent, type FormEvent } from "react";

const STORAGE_KEY = "portfolio-contact-form";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function getSavedFormData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      return {
        ...initialFormData,
        ...JSON.parse(savedData),
      };
    }
  } catch {
    console.error("Unable to load saved contact form data.");
  }

  return initialFormData;
}

function Contact() {
  const [formData, setFormData] = useState(getSavedFormData);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [gmailLink, setGmailLink] = useState("");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedData)
    );

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus("");
    setGmailLink("");
  }

  function validateForm() {
    const newErrors = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(
      (error) => error !== ""
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) return;

    // Replace with your public contact email
    const recipient = "jonykhan10111@gmail.com";

    const subject = encodeURIComponent(
      formData.subject.trim()
    );

    const body = encodeURIComponent(
      `Hi Jony,\n\n` +
      `${formData.message.trim()}\n\n` +
      `Best regards,\n` +
      `${formData.name.trim()}\n\n` +
      `Contact Email: ${formData.email.trim()}`
    );

    const url =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(recipient)}` +
      `&su=${subject}` +
      `&body=${body}`;

    setGmailLink(url);

    const gmailWindow = window.open(url, "_blank");

    if (gmailWindow) {
      setStatus(
        "Gmail Compose opened! Review your message and click Send."
      );
    } else {
      setStatus(
        "Your browser blocked the new tab. Use the Open Gmail button below."
      );
    }
  }

  function handleClear() {
    setFormData(initialFormData);

    setErrors({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setStatus("");
    setGmailLink("");

    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <section
      className="contact-section scroll-reveal"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">

        <div className="contact-heading">
          <p>GET IN TOUCH</p>

          <h2 id="contact-heading">
            Let's Work Together
          </h2>

          <span>
            Have a project in mind? Feel free to send me a message.
          </span>
        </div>

        {/* Phone and WhatsApp Contact Information */}
        <div className="contact-methods">

          <a
            href="tel:+8801756066823"
            className="contact-method-card"
            aria-label="Call me directly"
          >
            <span
              className="contact-method-icon"
              aria-hidden="true"
            >
              📞
            </span>

            <div>
              <h3>Phone</h3>
              <p>Call Me Directly</p>
            </div>
          </a>

          <a
            href="https://wa.me/8801756066823"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-method-card"
            aria-label="Chat with me on WhatsApp"
          >
            <span
              className="contact-method-icon"
              aria-hidden="true"
            >
              💬
            </span>

            <div>
              <h3>WhatsApp</h3>
              <p>Chat With Me</p>
            </div>
          </a>

          {/* Email Contact Card */}
          <button
            type="button"
            className="contact-method-card"
            onClick={() => setShowForm(true)}
            aria-expanded={showForm}
            aria-controls="contact-form"
          >
            <span
              className="contact-method-icon"
              aria-hidden="true"
            >
              📧
            </span>

            <div>
              <h3>Email</h3>
              <p>Send Me a Message</p>
            </div>
          </button>

        </div>

        {showForm && (
          <form
            id="contact-form"
            className="contact-form"
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-heading"
          >

            <h3 id="contact-form-heading">
              Send Me a Message
            </h3>

            <div className="contact-form-row">

              {/* Name Field */}
              <div>
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "name-error" : undefined
                  }
                />

                {errors.name && (
                  <small
                    id="name-error"
                    className="form-error"
                    role="alert"
                  >
                    {errors.name}
                  </small>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "email-error" : undefined
                  }
                />

                {errors.email && (
                  <small
                    id="email-error"
                    className="form-error"
                    role="alert"
                  >
                    {errors.email}
                  </small>
                )}
              </div>

            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "subject-error" : undefined
                }
              />

              {errors.subject && (
                <small
                  id="subject-error"
                  className="form-error"
                  role="alert"
                >
                  {errors.subject}
                </small>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message..."
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "message-error" : undefined
                }
              />

              {errors.message && (
                <small
                  id="message-error"
                  className="form-error"
                  role="alert"
                >
                  {errors.message}
                </small>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="contact-submit-btn"
            >
              Open Gmail & Send
            </button>

            {/* Clear Button */}
            <button
              type="button"
              className="contact-clear-btn"
              onClick={handleClear}
            >
              Clear Form
            </button>

            {/* Form Status */}
            {status && (
              <div
                className="form-success"
                role="status"
                aria-live="polite"
              >
                {status}
              </div>
            )}

            {/* Gmail Fallback Link */}
            {gmailLink && (
              <a
                href={gmailLink}
                target="_blank"
                rel="noopener noreferrer"
                className="gmail-fallback-link"
              >
                Open Gmail
              </a>
            )}

          </form>
        )}

      </div>
    </section>
  );
}

export default Contact;