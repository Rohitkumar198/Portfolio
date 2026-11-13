
import React from "react";

const projectsData = [
  {
    title: "staybnb App",
    description: `An Airbnb-inspired web application for booking and listing rental properties.
It allows users to browse properties with images, pricing, and location details.
Users can view property details and make booking reservations easily.
The application includes user authentication and host property management features.
Designed with a fully responsive and intuitive user interface.`,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Dsl7mFn2KHpU2FXOxqRIY5nEMJBOcNi1pg&s",
    className: "airbnb",
    github: "https://github.com/Rohitkumar198/Airbnb-App",
    liveDemo: "https://airbnb-app-jade.vercel.app",
  },
  {
    title: "MiniShop App",
    description: `An e-commerce web application designed to provide a smooth online shopping experience.
It includes dynamic product listings with detailed product information.
Users can add, remove, and manage items in the shopping cart.
The application features a secure and user-friendly checkout process.
Built with a fully responsive UI to ensure compatibility across all devices.`,
    image:
      "https://www.quytech.com/blog/wp-content/uploads/2023/12/advanced-features-of-ecommerce-app.png",
    className: "ecommerce",
    github: "https://github.com/Rohitkumar198/MiniShop-Ecommerce-App",
    liveDemo: "https://minishop-ecommerce-app.vercel.app",
  },
];

const Projects = () => {
  return (
    <div>
      <h2 className="sub-title">Projects</h2>

      <section id="projects">
        {projectsData.map((project, index) => (
          <div className="project-card" key={index}>
            <div className={`project-left ${project.className}`}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>

            <div className="project-right">
              <img src={project.image} alt={project.title} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Projects;
