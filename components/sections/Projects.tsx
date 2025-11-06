
import React from 'react';

const Projects: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <p>{`{`}</p>
            <div className="ml-4">
                <p><span className="text-purple-400">"projects"</span>: [</p>
                <div className="ml-4">
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"name"</span>: <span className="text-green-400">"Food Delivery App"</span>,</p>
                        <p><span className="text-purple-400">"stack"</span>: [<span className="text-green-400">"HTML"</span>, <span className="text-green-400">"CSS"</span>],</p>
                        <p><span className="text-purple-400">"demo"</span>: <span className="text-green-400">"<a href='#' className='hover:underline'>Live Demo</a>"</span></p>
                    </div>
                    <p>{`},`}</p>
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"name"</span>: <span className="text-green-400">"Tenzi Game"</span>,</p>
                        <p><span className="text-purple-400">"stack"</span>: [<span className="text-green-400">"React Web App"</span>],</p>
                        <p><span className="text-purple-400">"demo"</span>: <span className="text-green-400">"<a href='#' className='hover:underline'>Live Demo</a>"</span></p>
                    </div>
                    <p>{`},`}</p>
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"name"</span>: <span className="text-green-400">"Multiple Spring Boot Applications"</span>,</p>
                         <p><span className="text-purple-400">"description"</span>: <span className="text-green-400">"Developed web services and enterprise solutions with MySQL and JPA/Hibernate."</span>,</p>
                        <p><span className="text-purple-400">"repository"</span>: <span className="text-green-400">"<a href='https://github.com/Ponraj-kannan' target='_blank' rel='noopener noreferrer' className='hover:underline'>GitHub</a>"</span></p>
                    </div>
                    <p>{`}`}</p>
                </div>
                <p>],</p>
                <br />

                <p><span className="text-purple-400">"competitiveProgramming"</span>: [</p>
                <div className="ml-4">
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"platform"</span>: <span className="text-green-400">"LeetCode"</span>,</p>
                        <p><span className="text-purple-400">"solved"</span>: <span className="text-yellow-400">200+</span></p>
                    </div>
                     <p>{`},`}</p>
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"platform"</span>: <span className="text-green-400">"HackerRank"</span>,</p>
                        <p><span className="text-purple-400">"solved"</span>: <span className="text-yellow-400">250+</span>,</p>
                         <p><span className="text-purple-400">"certifications"</span>: [<span className="text-green-400">"Problem Solving (Basic)"</span>, <span className="text-green-400">"Problem Solving (Intermediate)"</span>]</p>
                    </div>
                    <p>{`},`}</p>
                    <p>{`{`}</p>
                    <div className="ml-4">
                        <p><span className="text-purple-400">"platform"</span>: <span className="text-green-400">"GeeksForGeeks"</span>,</p>
                        <p><span className="text-purple-400">"solved"</span>: <span className="text-yellow-400">250+</span></p>
                    </div>
                    <p>{`}`}</p>
                </div>
                <p>]</p>
            </div>
            <p>{`}`}</p>
        </div>
    );
};

export default Projects;
