import React, { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import './Projects.css';

const ProjectCard = ({ project }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const transform = useMotionTemplate`perspective(1000px) rotateX(${y.get() * -10}deg) rotateY(${x.get() * 10}deg)`;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform }}
            className={`project-card ${project.size}`}
        >
            <div className="project-content">
                <div className="project-top">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                </div>
                <div className="project-overlay">
                    <div className="project-tech">
                        {project.tech.map((t, i) => (
                            <span key={i} className="tech-pill">{t}</span>
                        ))}
                    </div>
                    <div className="project-links">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="icon-link">
                            <Github size={20} />
                        </a>
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="icon-link">
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projects = [
        {
            title: "Nebula Dashboard",
            description: "Real-time analytics platform processing 1M+ events/day.",
            tech: ["React", "D3.js", "Node.js", "Redis"],
            size: "large",
            link: "#",
            github: "#"
        },
        {
            title: "Flux Commerce",
            description: "Headless e-commerce solution with sub-second load times.",
            tech: ["Next.js", "Stripe", "PostgreSQL"],
            size: "medium",
            link: "#",
            github: "#"
        },
        {
            title: "TaskFlow API",
            description: "High-concurrency task management backend.",
            tech: ["Go", "gRPC", "Docker"],
            size: "medium",
            link: "#",
            github: "#"
        },
        {
            title: "DevSocial",
            description: "Social network for developers with code sharing.",
            tech: ["MERN Stack", "Socket.io"],
            size: "medium",
            link: "#",
            github: "#"
        },
        {
            title: "CloudScale",
            description: "Infrastructure automation tool.",
            tech: ["Python", "AWS SDK", "Terraform"],
            size: "medium",
            link: "#",
            github: "#"
        }
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Featured Work
                </motion.h2>
                <div className="bento-grid">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
