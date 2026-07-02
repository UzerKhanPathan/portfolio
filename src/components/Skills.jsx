import React, { useState } from 'react';
import { Layout, Server, Cpu, Database, Award, Code, Globe, Terminal, Settings } from 'lucide-react';

const Skills = () => {
    const categories = [
        { id: 'languages', label: 'Languages', icon: <Code className="w-4 h-4" /> },
        { id: 'frontend', label: 'Frontend', icon: <Layout className="w-4 h-4" /> },
        { id: 'backend', label: 'Backend & DB', icon: <Server className="w-4 h-4" /> },
        { id: 'devops', label: 'DevOps & Tools', icon: <Settings className="w-4 h-4" /> },
        { id: 'ai', label: 'AI & Data Science', icon: <Cpu className="w-4 h-4" /> }
    ];

    const skillsData = {
        languages: [
            { name: 'Java', level: 'Advanced', value: 90, icon: <Terminal className="text-orange-500 w-6 h-6" /> },
            { name: 'Python', level: 'Advanced', value: 85, icon: <Terminal className="text-blue-400 w-6 h-6" /> },
            { name: 'JavaScript', level: 'Advanced', value: 88, icon: <Code className="text-yellow-400 w-6 h-6" /> },
            { name: 'HTML5 / CSS3', level: 'Expert', value: 95, icon: <Globe className="text-orange-400 w-6 h-6" /> }
        ],
        frontend: [
            { name: 'React', level: 'Advanced', value: 90, icon: <Globe className="text-cyan-400 w-6 h-6" /> },
            { name: 'Tailwind CSS', level: 'Advanced', value: 92, icon: <Layout className="text-teal-400 w-6 h-6" /> },
            { name: 'Vite / PostCSS', level: 'Intermediate', value: 80, icon: <Globe className="text-purple-400 w-6 h-6" /> }
        ],
        backend: [
            { name: 'Node.js', level: 'Advanced', value: 85, icon: <Server className="text-green-500 w-6 h-6" /> },
            { name: 'Express.js', level: 'Advanced', value: 85, icon: <Server className="text-gray-400 w-6 h-6" /> },
            { name: 'MongoDB', level: 'Advanced', value: 82, icon: <Database className="text-green-400 w-6 h-6" /> },
            { name: 'SQLite', level: 'Intermediate', value: 78, icon: <Database className="text-blue-500 w-6 h-6" /> }
        ],
        devops: [
            { name: 'Docker', level: 'Intermediate', value: 75, icon: <Database className="text-blue-400 w-6 h-6" /> },
            { name: 'Git & GitHub', level: 'Advanced', value: 88, icon: <Settings className="text-white w-6 h-6" /> },
            { name: 'Apache Kafka', level: 'Intermediate', value: 70, icon: <Settings className="text-purple-400 w-6 h-6" /> },
            { name: 'Redis', level: 'Intermediate', value: 72, icon: <Database className="text-red-500 w-6 h-6" /> }
        ],
        ai: [
            { name: 'Natural Language Processing', level: 'Intermediate', value: 75, icon: <Cpu className="text-indigo-400 w-6 h-6" /> },
            { name: 'OpenCV / Computer Vision', level: 'Intermediate', value: 78, icon: <Cpu className="text-emerald-400 w-6 h-6" /> },
            { name: 'MobileNet SSD', level: 'Intermediate', value: 70, icon: <Cpu className="text-pink-400 w-6 h-6" /> }
        ]
    };

    const [activeTab, setActiveTab] = useState('languages');

    return (
        <section id="skills" className="py-24 relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Expertise</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        A showcase of programming languages, frameworks, developer tools, and concepts I specialize in.
                    </p>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
                </div>

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveTab(category.id)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-all duration-300 ${
                                activeTab === category.id
                                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                                    : 'bg-black/30 border-white/10 text-slate-400 hover:border-white/20 hover:text-white hover:bg-black/50'
                            }`}
                        >
                            {category.icon}
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-6 min-h-[300px]">
                    {skillsData[activeTab].map((skill, index) => (
                        <div
                            key={index}
                            className="p-6 glass-card glass-card-hover rounded-2xl flex flex-col justify-between"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                        {skill.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                                        <span className="text-xs text-blue-400 font-semibold">{skill.level}</span>
                                    </div>
                                </div>
                                <Award className="w-5 h-5 text-slate-600" />
                            </div>

                            {/* Progress bar */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-slate-500 font-mono">
                                    <span>Proficiency</span>
                                    <span>{skill.value}%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5 p-[1px]">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                                        style={{ width: `${skill.value}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
