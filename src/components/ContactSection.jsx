import React, { useState } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdCall } from "react-icons/md";
import { Link } from "react-router-dom";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    try {
      const formData = new FormData(event.target);
      formData.append("access_key", "4b8643e8-27e9-42cf-b3ce-a2161060efb2");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  return (
    <section id="contact" className="w-full px-6 md:px-16 py-16">
      {/* Heading */}
      <div className="flex items-center mb-16">
        <div className="flex-grow border-t-4 border-purple-500"></div>
        <h1 className="px-6 text-3xl text-center">Contact</h1>
        <div className="flex-grow border-t-4 border-purple-500"></div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-16 items-start">
        
        {/* LEFT : LET'S TALK */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-transparent">
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            <span className="text-white">Let's</span>{" "}
            <span className="text-[rgb(87,78,192)]">talk</span>
          </h2>

          <p className="text-gray-400 mb-10 leading-relaxed max-w-md">
            Interested in working together or have a project in mind? 
            I’m open to frontend and MERN stack opportunities. Feel free to send a message.
          </p>

          <div className="space-y-6 text-gray-300 text-lg">
            <div className="flex items-center gap-4">
              <MdEmail className="text-2xl text-purple-500" />
              <span>anijajamra@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <MdCall className="text-2xl text-purple-500" />
              <span>+91-9926472952</span>
            </div>

            <div className="flex items-center gap-4">
              <MdLocationOn className="text-2xl text-purple-500" />
              <span>Indore(MP)</span>
            </div>
          </div>
        </div>

        {/* RIGHT : FORM */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-transparent">
          <h2 className="text-3xl mb-8 font-bold">
            Connect With <span className="text-[rgb(87,78,192)]">ME!</span>
          </h2>

          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-4 border-2 border-[rgb(87,78,192)] bg-black text-white rounded-md"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-4 border-2 border-[rgb(87,78,192)] bg-black text-white rounded-md"
              required
            />

            <textarea
              name="message"
              placeholder="Enter your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="p-4 border-2 border-[rgb(87,78,192)] bg-black text-white rounded-md h-36 resize-none"
              required
            />

            <button
              type="submit"
              className="mt-2 bg-[rgb(87,78,192)] hover:bg-[rgb(55,47,136)] text-white py-4 rounded-md font-bold transition"
            >
              Send Message 💬
            </button>
          </form>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-14">
        <Link to="https://github.com/" target="_blank">
          <FaGithub className="text-2xl hover:text-gray-400" />
        </Link>
        <Link to="https://instagram.com/" target="_blank">
          <FaInstagram className="text-2xl hover:text-pink-500" />
        </Link>
        <Link to="https://linkedin.com/" target="_blank">
          <FaLinkedinIn className="text-2xl hover:text-blue-500" />
        </Link>
        <Link to="https://wa.me/919926472952" target="_blank">
          <FaWhatsapp className="text-2xl hover:text-green-500" />
        </Link>
      </div>
    </section>
  );
};

export default ContactSection;
