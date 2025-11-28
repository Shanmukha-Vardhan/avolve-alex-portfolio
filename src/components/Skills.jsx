import React from 'react';
import { Code2, Database, Layout, Server, Terminal, Globe, Cpu, Layers } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skills = [
        {
            category: "Frontend",
            icon: <Layout size={24} />,
            techs: ["React", "TypeScript", "Next.js", "Redux", "HTML5/CSS3"]
        },
        {
            category: "Backend",
            icon: <Server size={24} />,
            techs: ["Node.js", "Express", "Python", "Go", "GraphQL"]
        },
        {
            category: "Database",
            icon: <Database size={24} />,
            techs: ["PostgreSQL", "MongoDB", "Redis", "Firebase"]
        },
        {
            category: "DevOps",
            icon: <Terminal size={24} />,
            techs: ["Docker", "AWS", "CI/CD", "Git", "Nginx"]
        }
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <h2 className="section-title">Technical Arsenal</h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-card">
                            <div className="skill-header">
                                <div className="skill-icon">{skill.icon}</div>
                                <h3>{skill.category}</h3>
                            </div>
                            <div className="skill-tags">
                                {skill.techs.map((tech, i) => (
                                    <span key={i} className="skill-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
