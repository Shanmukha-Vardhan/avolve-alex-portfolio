import React from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-content">
                <h2 className="section-title">Let's Build Something Scalable</h2>
                <p className="contact-text">
                    I'm currently available for freelance work and full-time opportunities.
                    If you have a project that needs high performance and clean code, let's talk.
                </p>

                <a href="mailto:contact.avolve@gmail.com" className="email-button">
                    <Mail className="email-icon" />
                    contact.avolve@gmail.com
                </a>

                <div className="social-links">
                    <a href="#" className="social-link"><Github /></a>
                    <a href="#" className="social-link"><Linkedin /></a>
                    <a href="#" className="social-link"><Twitter /></a>
                </div>

                <footer className="footer">
                    <p>&copy; {new Date().getFullYear()} ShanmukhaVardhan. Built with React & Vanilla CSS.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
