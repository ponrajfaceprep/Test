
import React from 'react';

const Skills: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <p><span className="text-purple-400">export const</span> <span className="text-cyan-400">technicalProficiencies</span> = {</p>
            
            <div className="ml-4">
                <p className="text-green-400">// Programming Languages</p>
                <p><span className="text-blue-400">programmingLanguages</span>: [<span className="text-green-400">'Java'</span>, <span className="text-green-400">'C++'</span>, <span className="text-green-400">'C'</span>],</p>
                <br />

                <p className="text-green-400">// Frontend Technologies</p>
                <p><span className="text-blue-400">frontend</span>: [<span className="text-green-400">'React.js'</span>, <span className="text-green-400">'JavaScript'</span>, <span className="text-green-400">'HTML & CSS'</span>],</p>
                <br />

                <p className="text-green-400">// Backend Technologies</p>
                <p><span className="text-blue-400">backend</span>: [<span className="text-green-400">'Spring Boot'</span>, <span className="text-green-400">'Hibernate'</span>, <span className="text-green-400">'JSP'</span>],</p>
                <br />
                
                <p className="text-green-400">// Database</p>
                <p><span className="text-blue-400">database</span>: [<span className="text-green-400">'MySQL'</span>],</p>
                <br />
                
                <p className="text-green-400">// Tools & IDEs</p>
                <p><span className="text-blue-400">toolsAndIDEs</span>: [<span className="text-green-400">'IntelliJ IDEA'</span>, <span className="text-green-400">'Eclipse'</span>, <span className="text-green-400">'Spring Tool Suite'</span>, <span className="text-green-400">'VS Code'</span>],</p>
            </div>

            <p>};</p>
        </div>
    );
};

export default Skills;
