'use client';

import type { FormEvent } from 'react';

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon. நன்றி!');
  };

  return (
    <div className="page-content">
      <main>
        <section>
          <h2>Contact Us</h2>
          <div className="contact-container">
            <div className="contact-form">
              <h3>Get in Touch</h3>
              <p style={{ marginBottom: '1.5rem', color: '#666' }}>
                Have questions about our programs? Want to volunteer or contribute? We&apos;d love to hear from you!
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="Enter your email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" placeholder="What would you like to discuss?" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Write your message here..." required></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>

            <div className="contact-info">
              <h3>Connect With Us</h3>
              <div className="info-item">
                <div className="icon">📧</div>
                <div className="details">
                  <h4>Email</h4>
                  <p>contact@anjirai.org</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon">📍</div>
                <div className="details">
                  <h4>Location</h4>
                  <p>Serving Tamil communities across the United States</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon">📚</div>
                <div className="details">
                  <h4>Book Donations</h4>
                  <p>We welcome Tamil book donations for our community library</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon">🤝</div>
                <div className="details">
                  <h4>Volunteer</h4>
                  <p>Join us in preserving Tamil culture for future generations</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
