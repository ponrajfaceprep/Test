
import React from 'react';

const Welcome: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-400 mb-4"># Welcome to My Portfolio</h1>
            <p className="mb-4">
                This is my interactive portfolio, designed to look and feel like Visual Studio Code.
            </p>
            <p className="mb-6">
                Use the <span className="text-yellow-400">EXPLORER</span> panel on the left to navigate through different sections of my resume, such as my experience, skills, and projects. Each section is represented as a "file" in a workspace.
            </p>
            <div className="bg-[#252526] p-4 rounded-lg">
                <p className="text-lg font-semibold text-green-400 mb-2">// Quick Navigation</p>
                <ul className="list-disc list-inside text-gray-400">
                    <li><code className="text-cyan-400">about.html</code> - Learn more about me.</li>
                    <li><code className="text-cyan-400">experience.jsx</code> - See my professional history.</li>
                    <li><code className="text-cyan-400">skills.ts</code> - View my technical proficiencies.</li>
                    <li><code className="text-cyan-400">projects.json</code> - Check out my work.</li>
                </ul>
            </div>
            <p className="mt-8 text-sm text-gray-500">
                Happy coding!
            </p>
        </div>
    );
};

export default Welcome;
