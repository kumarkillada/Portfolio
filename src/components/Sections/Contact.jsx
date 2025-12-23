import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
            <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                <h2 style={{ marginBottom: '1.5rem' }}>Get In Touch</h2>
                <p style={{ color: 'var(--color-text-dim)', marginBottom: '2rem' }}>
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                <a href="mailto:hello@example.com" style={{ display: 'inline-block', padding: '1rem 2rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-bg)', borderRadius: '4px', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Say Hello
                </a>
            </div>
        </section>
    );
};

export default Contact;
