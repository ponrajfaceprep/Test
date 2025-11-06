
import React from 'react';

const Education: React.FC = () => {
    return (
        <div className="text-gray-300 leading-relaxed max-w-4xl">
            <p><span className="text-purple-400">#include</span> <span className="text-green-400">&lt;stdio.h&gt;</span></p>
            <br />
            <p><span className="text-blue-400">void</span> <span className="text-yellow-400">displayEducation</span>() {`{`}</p>
            <div className="ml-4">
                <p className="text-green-400">// University Education</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"--- University ---\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"Institution: Vaigai college of Engineering, Madurai\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"Degree: Electronics and Communication Engineering\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"Duration: 2019 - 2023\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"CGPA: 8.3\\n\\n"</span>);</p>

                <p className="text-green-400">// School Education</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"--- School ---\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"Institution: Gandhi Niketan Hr sec school, Madurai\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"SSLC: 91.8%%\\n"</span>);</p>
                <p><span className="text-yellow-400">printf</span>(<span className="text-green-400">"HSC: 76.1%%\\n"</span>);</p>
            </div>
            <p>{`}`}</p>
            <br/>
            <p><span className="text-blue-400">int</span> <span className="text-yellow-400">main</span>() {`{`}</p>
            <div className="ml-4">
                <p><span className="text-yellow-400">displayEducation</span>();</p>
                <p><span className="text-purple-400">return</span> 0;</p>
            </div>
            <p>{`}`}</p>
        </div>
    );
};

export default Education;
