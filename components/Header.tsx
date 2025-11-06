
import React from 'react';
import { Section } from '../types';
import { VscClose, VscMarkdown, VscJson, VscCode, VscTerminalPowershell, VscSymbolFile, VscFile } from './Icons';

interface HeaderProps {
    openSections: Section[];
    activeSection: Section;
    onSelect: (section: Section) => void;
    onClose: (section: Section) => void;
}

const getIconForSection = (section: Section) => {
    switch (section) {
        case Section.WELCOME: return <VscMarkdown className="w-4 h-4 mr-2 text-blue-400" />;
        case Section.ABOUT: return <VscCode className="w-4 h-4 mr-2 text-orange-400" />;
        case Section.EXPERIENCE: return <VscTerminalPowershell className="w-4 h-4 mr-2 text-yellow-300" />;
        case Section.SKILLS: return <VscSymbolFile className="w-4 h-4 mr-2 text-cyan-400" />;
        case Section.PROJECTS: return <VscJson className="w-4 h-4 mr-2 text-yellow-500" />;
        case Section.EDUCATION: return <VscFile className="w-4 h-4 mr-2 text-purple-400" />;
        default: return <VscFile className="w-4 h-4 mr-2 text-gray-400" />;
    }
}

const Header: React.FC<HeaderProps> = ({ openSections, activeSection, onSelect, onClose }) => {
    return (
        <header className="bg-[#252526] flex items-center overflow-x-auto">
            {openSections.map(section => (
                <div
                    key={section}
                    onClick={() => onSelect(section)}
                    className={`flex items-center justify-between p-2 text-sm cursor-pointer border-r border-[#1e1e1e] whitespace-nowrap ${
                        activeSection === section
                            ? 'bg-[#1e1e1e] text-white border-t-2 border-t-blue-500'
                            : 'bg-[#2d2d2d] text-gray-400 hover:bg-[#3e3e42]'
                    }`}
                >
                    <div className="flex items-center">
                        {getIconForSection(section)}
                        <span>{section}</span>
                    </div>
                    <button 
                        onClick={(e) => { e.stopPropagation(); onClose(section); }}
                        className="ml-4 p-0.5 rounded hover:bg-[#3e3e42]"
                    >
                        <VscClose className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </header>
    );
};

export default Header;
