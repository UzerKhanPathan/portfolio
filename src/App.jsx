import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './pages/Projects';
import Education from './pages/Education';
import ContactForm from './components/ContactForm';
import AnonymousChat from './components/AnonymousChat';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-950 text-slate-200 selection:bg-blue-600 selection:text-white">
      <Header />
      <main className="flex-grow">
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="contact">
          <ContactForm />
        </section>
        <section id="anonymous-chat">
          <AnonymousChat />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
