
import React from 'react';
import { VscSourceControl, VscError, VscWarning, VscCheck, VscGithubInverted, VscMail, VscPerson } from './Icons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#007acc] text-white flex items-center justify-between text-xs px-4 py-1">
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                    <VscSourceControl className="w-4 h-4" />
                    <span>main</span>
                </div>
                <div className="hidden md:flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                        <VscError className="w-4 h-4" />
                        <span>0</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <VscWarning className="w-4 h-4" />
                        <span>0</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <span className="hidden md:block">UTF-8</span>
                <span className="hidden md:block">LF</span>
                <VscCheck className="w-4 h-4" />
                <span className="hidden md:block">Prettier</span>
                 <a href="https://github.com/Ponraj-kannan" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-gray-300">
                    <VscGithubInverted className="w-4 h-4" />
                    <span className="hidden sm:inline">GitHub</span>
                </a>
                 <a href="https://www.linkedin.com/in/ponraj-kannan-b01089222/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-gray-300">
                    <VscPerson className="w-4 h-4" />
                    <span className="hidden sm:inline">LinkedIn</span>
                </a>
                <a href="mailto:ponrajacc@gmail.com" className="flex items-center space-x-1 hover:text-gray-300">
                    <VscMail className="w-4 h-4" />
                    <span className="hidden sm:inline">Email</span>
                </a>
            </div>
        </footer>
    );
};

export default Footer;
