import React from 'react';

const Header = () => {
    return (
        <header style={{ padding: '1.5rem 0', position: 'fixed', width: '100%', top: 0, zIndex: 1000, backdropFilter: 'blur(10px)', backgroundColor: 'rgba(15, 23, 42, 0.8)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}>
                    Portfolio<span style={{ color: 'var(--color-text)' }}>.</span>
                </a>
                <nav>
                    <ul style={{ display: 'flex', gap: '2rem' }}>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Work</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
