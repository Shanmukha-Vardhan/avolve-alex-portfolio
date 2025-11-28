import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-content">
                <div className="logo">
                    AlexCarter
                </div>
                <ul className="nav-links">
                    <li><a href="#projects">Work</a></li>
                    <li><a href="#skills">Stack</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="/resume.pdf" className="btn-sm" download>Resume</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
