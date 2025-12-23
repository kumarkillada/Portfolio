import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '2rem 0', textAlign: 'center', backgroundColor: 'var(--color-surface)', marginTop: '4rem' }}>
            <div className="container">
                <p style={{ color: 'var(--color-text-dim)' }}>
                    &copy; {new Date().getFullYear()} Portfolio. Built with React & Vite.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
