import React from 'react';

const About = () => {
    return (
        <section id="about" className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
            <div className="container">
                <h2>About Me</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div>
                        <p style={{ marginBottom: '1rem', color: 'var(--color-text-dim)' }}>
                            Hello! I'm a passionate developer with a knack for building efficient and scalable web applications. I love learning new technologies and solving complex problems.
                        </p>
                        <p style={{ color: 'var(--color-text-dim)' }}>
                            My journey in web development started with a curiosity about how websites work, and it has evolved into a career where I strive to create seamless digital experiences.
                        </p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Skills</h3>
                        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {['React', 'JavaScript', 'CSS3', 'Node.js', 'Vite', 'Git'].map((skill) => (
                                <li key={skill} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--color-bg)', borderRadius: '999px', fontSize: '0.875rem', border: '1px solid var(--color-border)' }}>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
