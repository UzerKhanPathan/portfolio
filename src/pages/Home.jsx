import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ArrowDown } from 'lucide-react';
import HeroVisualizer from '../components/HeroVisualizer';

const Home = () => {
    const nameRef = useRef(null);
    const [typewriterText, setTypewriterText] = useState('');
    const fullText = 'B.Tech Computer Science Student & Full Stack Developer';

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            anime.set(nameRef.current.children, { translateY: 0, opacity: 1 });
            return;
        }

        // Hero Title Animation
        anime({
            targets: nameRef.current.children,
            translateY: [30, 0],
            opacity: [0, 1],
            delay: anime.stagger(150),
            easing: 'easeOutExpo',
            duration: 1500,
        });
    }, []);

    // Typewriter effect for subtitle
    useEffect(() => {
        let currentIndex = 0;
        const typingInterval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setTypewriterText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, 40);

        return () => clearInterval(typingInterval);
    }, []);

    return (
        <div className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-20 overflow-hidden text-center">
            {/* Particles Visualizer Background */}
            <div className="absolute inset-0 z-0">
                {React.useMemo(() => <HeroVisualizer />, [])}
            </div>

            {/* Subtle Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black pointer-events-none z-0" />

            {/* Hero Main Content */}
            <div ref={nameRef} className="z-10 space-y-6 md:max-w-3xl mx-auto relative select-none">
                <div className="space-y-4">
                    <p className="text-sm md:text-base text-blue-400 font-bold uppercase tracking-widest font-mono">
                        Welcome to my space
                    </p>
                    <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white leading-none">
                        Uzairkhan <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 text-glow-blue">
                            Pathan
                        </span>
                    </h1>
                </div>

                <p className="text-lg md:text-2xl text-slate-350 max-w-2xl mx-auto font-medium min-h-[3rem] tracking-wide">
                    {typewriterText}
                    <span className="animate-pulse text-blue-500 font-bold">|</span>
                </p>

                <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
                    <a
                        href="#projects"
                        className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 active:translate-y-0"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 bg-white/5 text-white border border-white/10 rounded-xl font-bold hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Let's Talk
                    </a>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                <a href="#about" className="text-slate-500 hover:text-white transition-colors" title="Scroll down">
                    <ArrowDown className="w-6 h-6" />
                </a>
            </div>
        </div>
    );
};

export default Home;
