import React from 'react';

const Hero = () => {
    return (
        <section id="hero" className="section-padding" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '8rem' }}>
            <div className="container">
                <h1 style={{ maxWidth: '800px', marginBottom: '1.5rem' }}>
                    Building digital experiences with <span style={{ color: 'var(--color-primary)' }}>precision</span> and <span style={{ color: 'var(--color-accent)' }}>passion</span>.
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-dim)', maxWidth: '600px', marginBottom: '2.5rem' }}>
                    I'm a creative developer focused on crafting clean, user-friendly, and interactive web applications.
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="#projects" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-bg)', borderRadius: '4px', fontWeight: 'bold' }}>
                        View Work
                    </a>
                    <a href="#contact" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontWeight: 'bold' }}>
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
