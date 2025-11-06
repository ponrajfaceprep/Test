
import React from 'react';

const About: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <p className="text-gray-500">&lt;!DOCTYPE html&gt;</p>
            <p className="text-gray-500">&lt;html lang="en"&gt;</p>
            <p className="ml-4 text-gray-500">&lt;body&gt;</p>
            
            <div className="ml-8">
                <h1 className="flex items-center my-4">
                    <span className="text-blue-400">&lt;h1&gt;</span>
                    <span className="mx-2 text-2xl md:text-3xl font-bold text-white">Ponraj Kannan</span>
                    <span className="text-blue-400">&lt;/h1&gt;</span>
                </h1>

                <div className="flex items-center text-lg text-gray-400 mb-6">
                    <span className="text-blue-400">&lt;p&gt;</span>
                    <span className="mx-2">Technical Mentor | DSA Trainer | Full Stack Technologies Educator</span>
                    <span className="text-blue-400">&lt;/p&gt;</span>
                </div>

                <div className="my-4">
                    <p className="text-blue-400">&lt;!-- Professional Summary --&gt;</p>
                    <p className="text-blue-400">&lt;div id="summary"&gt;</p>
                    <p className="ml-4 my-2">
                        Experienced Technical Mentor with 2+ years of experience delivering 1000+ hands-on sessions across 30+ colleges in all over India. Passionate about bridging academia and industry through practical, project-driven learning.
                    </p>
                    <p className="text-blue-400">&lt;/div&gt;</p>
                </div>
                
                <div className="my-4">
                    <p className="text-blue-400">&lt;!-- Contact Info --&gt;</p>
                    <p className="text-blue-400">&lt;ul&gt;</p>
                    <ul className="ml-4 space-y-2">
                        <li><span className="text-blue-400">&lt;li&gt;</span>Email: <a href="mailto:ponrajacc@gmail.com" className="text-green-400 hover:underline">ponrajacc@gmail.com</a><span className="text-blue-400">&lt;/li&gt;</span></li>
                        <li><span className="text-blue-400">&lt;li&gt;</span>LinkedIn: <a href="https://www.linkedin.com/in/ponraj-kannan-b01089222/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline">ponraj-kannan</a><span className="text-blue-400">&lt;/li&gt;</span></li>
                        <li><span className="text-blue-400">&lt;li&gt;</span>GitHub: <a href="https://github.com/Ponraj-kannan" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline">Ponraj-kannan</a><span className="text-blue-400">&lt;/li&gt;</span></li>
                        <li><span className="text-blue-400">&lt;li&gt;</span>Phone: <span className="text-yellow-400">9894058914</span><span className="text-blue-400">&lt;/li&gt;</span></li>
                    </ul>
                    <p className="text-blue-400">&lt;/ul&gt;</p>
                </div>
            </div>

            <p className="ml-4 text-gray-500">&lt;/body&gt;</p>
            <p className="text-gray-500">&lt;/html&gt;</p>
        </div>
    );
};

export default About;
