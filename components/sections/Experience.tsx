
import React from 'react';

const Experience: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <p className="mb-4"><span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</p>
            
            <p><span className="text-purple-400">const</span> <span className="text-yellow-400">ProfessionalExperience</span> = () =&gt; (</p>
            <div className="ml-4">
                <p><span className="text-blue-400">&lt;&gt;</span></p>
                <div className="ml-4">
                    <h1 className="flex items-center text-2xl font-bold my-4">
                        <span className="text-gray-500">{"<h1 className='title'>"}</span>
                        <span className="mx-2 text-white">Experience</span>
                        <span className="text-gray-500">{"</h1>"}</span>
                    </h1>

                    <div className="mb-8">
                        <h2 className="flex items-center text-xl font-semibold">
                            <span className="text-gray-500">{"<Job title='"}</span><span className="text-cyan-300">Technical Mentor</span><span className="text-gray-500">{"' />"}</span>
                        </h2>
                        <p className="my-1"><span className="text-purple-400">company</span>: <span className="text-green-400">"FACEPREP, Coimbatore"</span></p>
                        <p><span className="text-purple-400">duration</span>: <span className="text-green-400">"March 2023 - Present"</span></p>
                        <ul className="list-disc list-inside mt-2 ml-4 text-gray-400 space-y-1">
                            <li>Delivered 1000+ interactive technical sessions across 30+ colleges.</li>
                            <li>Mentored 2000+ students in web development and programming.</li>
                            <li>Designed and executed hands-on projects with React.js and SpringBoot.</li>
                            <li>Conducted workshops on Data Structures and Algorithms.</li>
                            <li>Guided students through coding challenges, hackathons, and industry-aligned projects.</li>
                        </ul>
                    </div>

                     <h1 className="flex items-center text-2xl font-bold my-4">
                        <span className="text-gray-500">{"<h1 className='title'>"}</span>
                        <span className="mx-2 text-white">Institutional Engagements</span>
                        <span className="text-gray-500">{"</h1>"}</span>
                    </h1>
                     <ul className="list-disc list-inside mt-2 ml-4 text-gray-400 space-y-2">
                        <li>Conducted placement-oriented training at colleges including PSG, Kumaraguru, KGISL, Sri Krishna, SNS, Sathyabama, and St. Joseph's.</li>
                        <li>Handled semester course on Competitive Programming at Mohan Babu University.</li>
                        <li>Delivered semester course on C Programming at Alliance University.</li>
                    </ul>

                </div>
                <p><span className="text-blue-400">&lt;/&gt;</span></p>
            </div>
            <p>);</p>

            <p className="mt-4"><span className="text-purple-400">export default</span> <span className="text-yellow-400">ProfessionalExperience</span>;</p>
        </div>
    );
};

export default Experience;
