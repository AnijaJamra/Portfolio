import React from 'react'
import { IoLogoJavascript } from 'react-icons/io'
import { FaHtml5, FaCss3Alt,FaNodeJs , FaReact, FaGithub, FaDocker } from "react-icons/fa";
import { SiTailwindcss, SiExpress,SiNetlify , SiMongodb, SiPostman, SiVercel } from "react-icons/si";

const SkillsSection = () => {
  return (
     <section id="skills" className="p-10 text-center">
          <div className="flex items-center mb-10">
          <div className="flex-grow border-t-4 border-purple-500"></div>
         <h1 className="px-4 text-3xl  text-center">Skills</h1>
         <div className="flex-grow border-t-4 border-purple-500"></div>
         </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <FaHtml5 className="text-6xl mx-auto" />
    <h1>HTML</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <FaCss3Alt className="text-6xl mx-auto" />
    <h1>CSS</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <SiTailwindcss className="text-6xl mx-auto" />
    <h1>Tailwind CSS</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <IoLogoJavascript className="text-6xl mx-auto" />
    <h1>JavaScript</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <FaReact className="text-6xl mx-auto" />
    <h1>React</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <SiExpress className="text-6xl mx-auto" />
    <h1>Express.js</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    < FaNodeJs  className="text-6xl mx-auto" />
    <h1>Node.js</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <SiMongodb className="text-6xl mx-auto" />
    <h1>MongoDB</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <FaGithub className="text-6xl mx-auto" />
    <h1>GitHub</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <SiPostman className="text-6xl mx-auto" />
    <h1>Postman</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <SiVercel className="text-6xl mx-auto" />
    <h1>Vercel</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    <FaDocker className="text-6xl mx-auto" />
    <h1>Docker</h1>
  </div>

  <div className="p-6 bg-purple-700 rounded-lg hover:scale-105 transition">
    < SiNetlify className="text-6xl mx-auto" />
    <h1>Netlify</h1>
  </div>
            </div>
          </section>
  )
}

export default SkillsSection
