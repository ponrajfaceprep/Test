
import React from 'react';
import { Section } from '../types';
import { VscFolder, VscFile, VscMarkdown, VscJson, VscCode, VscTerminalPowershell, VscSymbolFile } from './Icons';

interface SidebarProps {
    activeSection: Section;
    onSelect: (section: Section) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSelect }) => {
    const navItems = [
        { id: Section.WELCOME, label: 'welcome.md', icon: <VscMarkdown className="w-5 h-5 mr-2 text-blue-400" /> },
        { id: Section.ABOUT, label: 'about.html', icon: <VscCode className="w-5 h-5 mr-2 text-orange-400" /> },
        { id: Section.EXPERIENCE, label: 'experience.jsx', icon: <VscTerminalPowershell className="w-5 h-5 mr-2 text-yellow-300" /> },
        { id: Section.SKILLS, label: 'skills.ts', icon: <VscSymbolFile className="w-5 h-5 mr-2 text-cyan-400" /> },
        { id: Section.PROJECTS, label: 'projects.json', icon: <VscJson className="w-5 h-5 mr-2 text-yellow-500" /> },
        { id: Section.EDUCATION, label: 'education.c', icon: <VscFile className="w-5 h-5 mr-2 text-purple-400" /> },
    ];

    return (
        <aside className="w-64 bg-[#252526] p-2 hidden sm:flex flex-col">
            <div className="flex items-center p-2 text-sm text-gray-400">
                <p>EXPLORER</p>
            </div>
            <div className="flex items-center p-2 cursor-pointer">
                <VscFolder className="w-5 h-5 mr-2 text-gray-400" />
                <span className="font-bold text-gray-200">PORTFOLIO</span>
            </div>
            <nav className="flex flex-col ml-4">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => onSelect(item.id)}
                        className={`flex items-center p-1.5 my-0.5 text-left text-sm rounded-md transition-colors duration-150 ${
                            activeSection === item.id 
                                ? 'bg-[#37373d] text-white' 
                                : 'text-gray-400 hover:bg-[#2a2d2e] hover:text-white'
                        }`}
                    >
                        {item.icon}
                        {item.label}
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
