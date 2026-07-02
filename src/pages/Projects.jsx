import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ExternalLink, Github, Server, Activity, Database, Cpu, Layout, HelpCircle } from 'lucide-react';

const Projects = () => {
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Kafka Flow Animation
        const path = anime.path('.flow-path');

        if (path) {
            anime({
                targets: '.data-packet',
                translateX: path('x'),
                translateY: path('y'),
                rotate: path('angle'),
                easing: 'linear',
                duration: 2000,
                loop: true,
                delay: anime.stagger(500),
            });
        }

        // Pulse effect for nodes
        anime({
            targets: '.node-circle',
            scale: [1, 1.1],
            opacity: [0.8, 1],
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine',
            duration: 1000,
            delay: anime.stagger(200)
        });
    }, [activeTab]); // Restart animations when filter tab changes

    const projects = [
        {
            title: 'DollarConnect',
            role: 'MERN Stack Developer',
            desc: 'Freelance platform facilitating secure, double-hashed transactions using React, Node.js, Express, MongoDB, and Mailtrap integrations.',
            tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
            category: 'web',
            links: { github: '#', demo: '#' }
        },
        {
            title: 'People Counter',
            role: 'Computer Vision Engineer',
            desc: 'Real-time footfall analytics counter using OpenCV and a MobileNet Single Shot Detector (SSD) model for high-confidence detection.',
            tags: ['Python', 'OpenCV', 'MobileNet SSD'],
            category: 'ai',
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Atris: Text-to-Speech Engine',
            role: 'Backend Architect',
            desc: 'High-throughput event-driven TTS synthesis platform built with Node.js, powered by Apache Kafka events and Redis data cache.',
            tags: ['Kafka', 'Redis', 'Node.js', 'TTS'],
            category: 'systems',
            links: { github: '#', demo: '#' }
        },
        {
            title: 'AutoDocs parser',
            role: 'NLP Engineer',
            desc: 'Automated documentation extraction pipeline splitting text into smart chunks for LLM ingestion and indexing.',
            tags: ['Python', 'NLP', 'SentenceTransformers'],
            category: 'ai',
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Interactive Portfolio',
            role: 'Full Stack Creator',
            desc: 'A gorgeous dark-theme glassmorphism portfolio site with unified inquiry control centers, animations, and rate limits.',
            tags: ['React', 'Tailwind CSS', 'Vite', 'SQLite'],
            category: 'web',
            links: { github: '#', demo: '#' }
        }
    ];

    const filteredProjects = projects.filter(
        (project) => activeTab === 'all' || project.category === activeTab
    );

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'web', label: 'Web Applications' },
        { id: 'ai', label: 'AI & OpenCV' },
        { id: 'systems', label: 'Systems & Backend' }
    ];

    return (
        <div className="min-h-screen pt-24 pb-16 px-6 text-white">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Projects</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        A curated showcase of applications spanning web dev, machine learning, and systems architecture.
                    </p>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
                </div>

                {/* Kafka Flow Visualization Section (Atris Deep Dive) */}
                <section className="mb-20 bg-black/35 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Activity size={200} className="text-slate-600" />
                    </div>

                    <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
                        <div className="flex-1 space-y-6">
                            <div className="inline-block px-3.5 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full text-xs font-semibold tracking-wider uppercase">
                                Architecture Deep Dive
                            </div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">Atris: Text-to-Speech Engine</h2>
                            <p className="text-slate-300 leading-relaxed">
                                Visualizing the asynchronous event stream of our custom speech synthesis engine.
                                Powered by Apache Kafka for pub/sub message routing, Node.js workers for audio translation, and Redis caching.
                            </p>
                            <div className="flex flex-wrap gap-3 pt-2">
                                <span className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                                    <Server size={14} className="text-green-400" /> Apache Kafka
                                </span>
                                <span className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                                    <Database size={14} className="text-red-400" /> Redis Cache
                                </span>
                            </div>
                        </div>

                        {/* SVG Animation Container */}
                        <div className="flex-1 w-full flex justify-center py-4">
                            <div className="relative w-full max-w-[400px] h-[200px] bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
                                <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
                                    {/* Path */}
                                    <path
                                        d="M 50 100 C 100 100, 150 50, 200 100 S 300 150, 350 100"
                                        fill="none"
                                        stroke="#1e293b"
                                        strokeWidth="3"
                                        className="flow-path opacity-80"
                                    />

                                    {/* Nodes */}
                                    <g transform="translate(50, 100)">
                                        <circle r="16" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" className="node-circle" />
                                        <text y="32" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">UI Input</text>
                                    </g>
                                    <g transform="translate(200, 100)">
                                        <circle r="22" fill="#064e3b" stroke="#10b981" strokeWidth="2" className="node-circle" />
                                        <text y="38" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">Kafka Event</text>
                                    </g>
                                    <g transform="translate(350, 100)">
                                        <circle r="16" fill="#4c0519" stroke="#f43f5e" strokeWidth="2" className="node-circle" />
                                        <text y="32" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">Redis Cache</text>
                                    </g>

                                    {/* Moving Data Packets */}
                                    <circle r="5" fill="#60a5fa" className="data-packet shadow-[0_0_15px_rgba(96,165,250,0.8)]" />
                                    <circle r="5" fill="#34d399" className="data-packet shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${
                                activeTab === cat.id
                                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg'
                                    : 'bg-black/30 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {filteredProjects.map((project, idx) => (
                        <div
                            key={idx}
                            className="group p-8 rounded-2xl glass-card glass-card-hover flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">
                                        {project.title}
                                    </h3>
                                    <span className="text-xs uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded font-semibold tracking-wider text-slate-400">
                                        {project.category}
                                    </span>
                                </div>
                                <p className="text-xs text-blue-400 mb-4 font-semibold tracking-wide">{project.role}</p>
                                <p className="text-slate-350 text-sm leading-relaxed mb-6">
                                    {project.desc}
                                </p>
                            </div>

                            <div>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[11px] font-mono px-3 py-1 bg-black/40 text-slate-300 rounded-full border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-6 border-t border-white/5 pt-4">
                                    <a
                                        href={project.links.github}
                                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-semibold"
                                    >
                                        <Github size={15} /> Source Code
                                    </a>
                                    <a
                                        href={project.links.demo}
                                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-semibold"
                                    >
                                        <ExternalLink size={15} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
