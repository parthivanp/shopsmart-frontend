import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      setSuccessMessage("Please fill all the fields.");
      return;
    }

    setSuccessMessage("Your message has been sent successfully.");
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-hero-box">
          <div className="contact-hero-text">
            <span className="hero-chip">
              Support that moves with your order
            </span>
            <h1 className="section-title">Contact ShopSmart</h1>
            <p className="section-subtitle">
              Need help with orders, delivery, returns, payments, or account
              issues? Our support team is ready to help with fast, friendly
              assistance.
            </p>

            <div className="contact-hero-actions">
              <a
                href="mailto:support@shopsmart.com"
                className="hero-primary-btn"
              >
                Email Support
              </a>
              <a href="tel:+919876543210" className="hero-secondary-btn"></a>
            </div>

            <div className="contact-highlight-grid">
              <div className="contact-highlight-card">
                <h3>Fast Response</h3>
                <p>
                  We usually reply within 24 hours for every customer query.
                </p>
              </div>
              <div className="contact-highlight-card">
                <h3>Order Support</h3>
                <p>
                  Get help for tracking, checkout issues, and delivery updates.
                </p>
              </div>
              <div className="contact-highlight-card">
                <h3>Customer Care</h3>
                <p>
                  Clear support built for a smooth ecommerce shopping journey.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-main-grid">
          <div className="contact-info-panel">
            <div className="contact-info-card">
              <span className="contact-icon">EMAIL</span>
              <div>
                <h3>Email Support</h3>
                <p>support@shopsmart.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <span className="contact-icon">CALL</span>
              <div>
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <span className="contact-icon">LOC</span>
              <div>
                <h3>Location</h3>
                <p>Chennai, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="contact-info-card">
              <span className="contact-icon">TIME</span>
              <div>
                <h3>Working Hours</h3>
                <p>Mon - Sat, 9:00 AM - 8:00 PM</p>
              </div>
            </div>

            <div className="contact-support-box">
              <h3>What can we help with?</h3>
              <ul>
                <li>Order tracking and delivery questions</li>
                <li>Product details and stock availability</li>
                <li>Refund, return, and payment support</li>
                <li>Account and profile related help</li>
              </ul>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-box">
              <h2>Send us a message</h2>
              <p>
                Fill out the form below and our support team will get back to
                you soon.
              </p>

              {successMessage && (
                <div className="contact-success-message">{successMessage}</div>
              )}

              <form onSubmit={handleSubmit} className="contact-form-grid">
                <div className="form-row-two">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                />

                <textarea
                  name="message"
                  rows="7"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                />

                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="contact-faq-box">
          <h2 className="home-section-title center-text">
            Frequently Asked Questions
          </h2>

          <div className="contact-faq-grid">
            <div className="faq-card">
              <h3>How can I track my order?</h3>
              <p>
                Contact our support team with your order details and we&apos;ll
                share the latest tracking status.
              </p>
            </div>

            <div className="faq-card">
              <h3>Do you support returns?</h3>
              <p>
                Yes, return and refund support is available based on product and
                order eligibility.
              </p>
            </div>

            <div className="faq-card">
              <h3>Can I update my delivery address?</h3>
              <p>
                Yes, address updates are possible before the order is shipped.
              </p>
            </div>

            <div className="faq-card">
              <h3>What if payment fails?</h3>
              <p>
                If payment fails, contact support and we&apos;ll help you
                complete your purchase safely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
