import React from 'react';
import { User, Code2, Sparkles, Brain, Award } from 'lucide-react';

const About = () => {
    const stats = [
        { label: 'Degree Pursuing', value: 'B.Tech CSE', icon: <User className="w-5 h-5 text-blue-400" /> },
        { label: 'Focus Area', value: 'Full Stack & AI', icon: <Code2 className="w-5 h-5 text-purple-400" /> },
        { label: 'Current CGPA (Diploma)', value: '8.83 CGPA', icon: <Award className="w-5 h-5 text-emerald-400" /> },
        { label: 'Key Interest', value: 'NLP & Event Streaming', icon: <Brain className="w-5 h-5 text-pink-400" /> },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            {/* Glowing background highlights */}
            <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
                    {/* Left Column: Graphic and Bio Summary */}
                    <div className="md:col-span-5 flex flex-col items-center">
                        <div className="relative group">
                            {/* Decorative glowing backplate */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />

                            {/* Visual Avatar Card */}
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass-card flex flex-col justify-center items-center p-8 border border-white/10 shadow-2xl">
                                <div className="p-5 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full border border-white/10 mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    <Sparkles className="w-16 h-16 text-blue-400 animate-pulse" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 text-center">Uzairkhan Pathan</h3>
                                <p className="text-sm text-slate-400 text-center font-medium">B.Tech Computer Science Student</p>
                                <p className="text-xs text-blue-400 mt-4 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">Vadodara, Gujarat</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Narrative and Stats */}
                    <div className="md:col-span-7 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-white">
                                Crafting scalable web platforms & intelligent software
                            </h3>
                            <p className="text-slate-300 leading-relaxed text-lg">
                                I am a Depressed Computer Science student and Full Stack Developer with playful interaction with LLM agents. From building real-time computer vision counters to event-driven processing pipelines with Apache Kafka, I love taking on complex shits challenges.
                            </p>
                            <p className="text-slate-300 leading-relaxed text-lg">
                                I'm the kind of person who can spend hours chasing a tiny bug, question every life decision while it's happening, and still smile when the code finally works
                            </p>
                            <p className="text-slate-400 leading-relaxed">
                                Outside of coding, you'll find me thinking about football tactics, dreaming up project ideas I'll probably start at 2 AM, and laughing at problems that stressed me out yesterday.
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="p-5 glass-card glass-card-hover rounded-xl flex items-start gap-4"
                                >
                                    <div className="p-3 bg-white/5 rounded-lg border border-white/10 shrink-0">
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</p>
                                        <p className="text-lg font-bold text-white mt-1">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
