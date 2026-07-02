import React from 'react';
import { Briefcase, Users, Code, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: 'Freelance Full Stack Developer',
            company: 'Self-Employed / DollarConnect',
            location: 'Remote',
            period: '2024 - Present',
            description: 'Building custom software platforms and web applications. Created DollarConnect using the MERN stack with secure JWT auth and automated transactional email workflows.',
            icon: <Code className="w-5 h-5 text-blue-400" />
        },
        {
            role: 'Academic Team Lead',
            company: 'Sigma University Research Project',
            location: 'Vadodara, Gujarat',
            period: '2023 - 2024',
            description: 'Directed a small engineering team to research, implement, and deploy a Computer Vision-based Footfall People Counter using OpenCV and MobileNet SSD.',
            icon: <Briefcase className="w-5 h-5 text-purple-400" />
        },
        {
            role: 'Technical Organizer & Volunteer',
            company: 'Sigma University Student Activity Club',
            location: 'Vadodara, Gujarat',
            period: '2022 - 2024',
            description: 'Organized and managed university hackathons, coding workshops, and tech talks. Handled logistics, peer mentoring, and coordination for events with 200+ attendees.',
            icon: <Users className="w-5 h-5 text-emerald-400" />
        }
    ];

    return (
        <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/20">
            <div className="container mx-auto px-6 max-w-4xl relative">
                
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
                        Professional & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Extracurriculars</span>
                    </h2>
                    <p className="text-slate-400 text-lg">
                        A view of my work history, academic leadership roles, and technical engagements.
                    </p>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
                </div>

                <div className="relative pl-6 md:pl-0">
                    {/* Vertical Timeline Divider Line */}
                    <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-slate-800 transform md:-translate-x-1/2" />

                    <div className="space-y-12">
                        {experiences.map((exp, idx) => {
                            const isEven = idx % 2 === 0;
                            return (
                                <div 
                                    key={idx} 
                                    className={`relative flex flex-col md:flex-row items-center gap-8 ${
                                        isEven ? 'md:flex-row-reverse' : ''
                                    }`}
                                >
                                    {/* Timeline Marker Point */}
                                    <div className="absolute left-6 md:left-1/2 -translate-x-[9px] md:-translate-x-1/2 w-[18px] h-[18px] rounded-full bg-blue-500 border-4 border-black z-10 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />

                                    {/* Content Card container */}
                                    <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-8">
                                        <div className="glass-card glass-card-hover p-6 rounded-2xl relative shadow-xl">
                                            {/* Header Section */}
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-white shrink-0">
                                                    {exp.icon}
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-white leading-snug">{exp.role}</h3>
                                                    <p className="text-sm text-slate-400 font-semibold">{exp.company}</p>
                                                </div>
                                            </div>

                                            {/* Details Info bar */}
                                            <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-mono mb-4 border-b border-white/5 pb-3">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3.5 h-3.5 text-blue-500" /> {exp.period}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5 text-purple-500" /> {exp.location}
                                                </span>
                                            </div>

                                            {/* Description text */}
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Spacer cell for grid alignment */}
                                    <div className="hidden md:block w-1/2" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
