import React, { useState } from 'react';
import './FloatingCTA.css';

const FloatingCTA = () => {
    const [text, setText] = useState("Built by Avolve");

    return (
        <a
            href="https://avolve-agency.vercel.app/#contact"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-cta"
            onMouseEnter={() => setText("Make it yours")}
            onMouseLeave={() => setText("Built by Avolve")}
            aria-label="Contact Avolve Agency"
        >
            <span className="cta-content">{text}</span>
        </a>
    );
};

export default FloatingCTA;
