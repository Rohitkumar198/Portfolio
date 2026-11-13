
import React, { useState } from "react";

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: ""
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api";

      const response = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim()
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Your message could not be submitted. Please try again."
        );
      }

      window.alert(
        result.message || "Thank you! Your message has been submitted successfully."
      );

      setFormData(initialFormData);

    } catch (error) {
      console.error("Contact form error:", error);

      window.alert(
        error.message || "Unable to submit your message. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="sub-title">Contact Us</h2>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>

            <div className="row">
              <div className="input-group">
                <label htmlFor="firstName">FIRST NAME</label>

                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  maxLength={60}
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="lastName">LAST NAME</label>

                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  maxLength={60}
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="input-group">
                <label htmlFor="email">EMAIL</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="phone">PHONE NUMBER</label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={30}
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="input-group full">
              <label htmlFor="message">WHAT DO YOU HAVE IN MIND</label>

              <textarea
                id="message"
                name="message"
                placeholder="Please enter your query..."
                value={formData.message}
                onChange={handleChange}
                maxLength={5000}
                rows={5}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-box submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

          </form>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Get in touch</h2>

          <p>
            Get in touch with us for any inquiries or collaborations.
            We’ll get back to you as soon as possible.
          </p>

          <div className="info-item">
            <i className="fas fa-phone"></i>
            <a href="tel:+919919629082">+91 9919629082</a>
          </div>

          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <a href="mailto:rk7799804@gmail.com">
              rk7799804@gmail.com
            </a>
          </div>

          <div className="info-item">
            <i className="fas fa-location-dot"></i>
            <span>Mirzapur, Uttar Pradesh 231306</span>
          </div>

          <div className="home-sci">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>

            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
            </a>

            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
