import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-heading">Get In Touch</h2>
      <p className="contact-message">
        My inbox is always open. Whether you have a question or just want to
        say hi, I'll try my best to get back to you!
      </p>
      <form action="https://api.web3forms.com/submit" method="POST" className="contact-form">
        <input type="hidden" name="access_key" value="df6049f8-cc7c-4552-b4fa-7c744f7b7b35" />
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit" className="contact-button">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;