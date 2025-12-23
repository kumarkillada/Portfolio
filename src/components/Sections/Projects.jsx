import React from 'react';

const projects = [
    {
        title: 'Project Alpha',
        description: 'A responsive e-commerce dashboard featuring real-time data visualization and dark mode.',
        tags: ['React', 'Chart.js', 'Tailwind'],
    },
    {
        title: 'Project Beta',
        description: 'A social media platform for creatives to share their work and collaborate on projects.',
        tags: ['Next.js', 'Supabase', 'Framer Motion'],
    },
    {
        title: 'Project Gamma',
        description: 'An AI-powered task management tool that helps teams stay organized and productive.',
        tags: ['Vue', 'Firebase', 'OpenAI API'],
    },
];

const Projects = () => {
    return (
        <section id="projects" className="section-padding">
            <div className="container">
                <h2 style={{ marginBottom: '3rem' }}>Selected Work</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {projects.map((project, index) => (
                        <div key={index} style={{ padding: '1.5rem', backgroundColor: 'var(--color-surface)', borderRadius: '8px', border: '1px solid var(--color-border)', transition: 'transform 0.2s ease', cursor: 'pointer' }}>
                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{project.title}</h3>
                            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1rem', fontSize: '0.95rem' }}>{project.description}</p>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {project.tags.map((tag) => (
                                    <span key={tag} style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--color-bg)', borderRadius: '4px', color: 'var(--color-accent)' }}>
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
