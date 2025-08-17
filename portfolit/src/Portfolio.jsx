import React from "react";

const Portfolio = () => {
  const skills = ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Python"];
  const projects = [
    {
      title: "E-Commerce Website",
      description: "A fully responsive online store built with React & Tailwind.",
      link: "#",
    },
    {
      title: "Chat App",
      description: "Real-time chat app using Node.js, Socket.io, and MongoDB.",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio to showcase my work & skills.",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm Aditya  👋</h1>
        <p className="text-lg md:text-2xl">Frontend Developer | React.js Enthusiast</p>
        <a
          href="#contact"
          className="mt-6 inline-block px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-200"
        >
          Contact Me
        </a>
      </header>

      {/* Skills Section */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full shadow text-sm md:text-base"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                className="text-blue-600 font-medium hover:underline"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <p className="mb-6 text-gray-600">
          Feel free to reach out for collaborations or just a friendly chat 😊
        </p>
        <a
          href="mailto:youremail@example.com"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-gray-800 text-white mt-10">
        <p>© {new Date().getFullYear()} Aditya. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
