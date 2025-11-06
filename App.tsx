
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import { Section } from './types';
import Welcome from './components/sections/Welcome';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>(Section.WELCOME);
    const [openSections, setOpenSections] = useState<Section[]>([Section.WELCOME]);

    const handleSectionSelect = (section: Section) => {
        setActiveSection(section);
        if (!openSections.includes(section)) {
            setOpenSections([...openSections, section]);
        }
    };
    
    const handleCloseSection = (sectionToClose: Section) => {
        const newOpenSections = openSections.filter(sec => sec !== sectionToClose);
        setOpenSections(newOpenSections);

        if (activeSection === sectionToClose) {
            if (newOpenSections.length > 0) {
                setActiveSection(newOpenSections[newOpenSections.length - 1]);
            } else {
                setActiveSection(Section.WELCOME); // Fallback to welcome or another default
            }
        }
    }

    const renderSection = () => {
        if (!openSections.includes(activeSection) && openSections.length > 0) {
           // This case should ideally not be hit with proper state management
           // but as a fallback, set active to the last open one.
           setActiveSection(openSections[openSections.length-1]);
           return null;
        }

        switch (activeSection) {
            case Section.WELCOME:
                return <Welcome />;
            case Section.ABOUT:
                return <About />;
            case Section.EXPERIENCE:
                return <Experience />;
            case Section.SKILLS:
                return <Skills />;
            case Section.PROJECTS:
                return <Projects />;
            case Section.EDUCATION:
                return <Education />;
            default:
                 if(openSections.length === 0) return <Welcome />
                 return null;
        }
    };

    return (
        <div className="flex flex-col h-screen font-mono bg-[#1e1e1e] text-gray-300">
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} onSelect={handleSectionSelect} />
                <main className="flex-1 flex flex-col">
                    <Header 
                        openSections={openSections} 
                        activeSection={activeSection}
                        onSelect={handleSectionSelect}
                        onClose={handleCloseSection}
                    />
                    <div className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto bg-[#1e1e1e]">
                        {renderSection()}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default App;
