import React from 'react'
import aboutImg from "../assets/view-3d-girl-with-open-book.png";

const AboutSection = () => {
  return (
    <section id="about" className="p-10">
      {/* Heading */}
      <div className="flex items-center mb-10">
        <div className="flex-grow border-t-4 border-purple-500"></div>
        <h1 className="px-4 text-3xl text-center">About</h1>
        <div className="flex-grow border-t-4 border-purple-500"></div>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={aboutImg}
            alt="About"
            className="w-80 h-auto object-cover rounded-xl"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2 text-center md:text-left text-white">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Hi!</h2>

          <p className="text-lg leading-relaxed mb-6">
            I’m a Frontend-focused Full Stack Developer who enjoys creating clean,
            responsive, and user-friendly web interfaces. I love working on the
            visual side of web applications and turning designs into smooth,
            interactive experiences. I mainly work with React, JavaScript, HTML,
            CSS, and Tailwind CSS to build modern and responsive UIs. I also have a
            good understanding of backend technologies like Node.js, Express, and
            MongoDB, which helps me collaborate better and build complete
            solutions.
          </p>

          
          <a
            href="/resume.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[rgb(87,78,192)] hover:bg-[rgb(36,31,89)] w-full transition-all py-3 px-6 rounded-md cursor-pointer font-bold text-center"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
