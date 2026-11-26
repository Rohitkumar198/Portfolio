
const About = () => {
  return (
    <div className="about">
      <div className="about-text">
        <h2 className="sub-title">Experience</h2>

        <div className="experience-item">
          <h3>CBBC Wonders Pvt. Ltd. (JiPanditJi)</h3>

          <p className="experience-role">
            Full Stack Developer Intern | May 2026 – Present
          </p>

          <p className="experience-location">
            Noida, Uttar Pradesh
          </p>
          <ul>
            <li>
              <p id="para">
                Developed and maintained a production-ready platform for
                online Puja booking and e-commerce, delivering responsive
                web applications for real-world users.
              </p>
            </li>

            <li>
              <p>
                Created product catalogs, shopping cart functionality,
                and order management systems, enabling customers to
                browse products, manage selections, and track purchases.
              </p>
            </li>

            <li>
              <p>
                Developed RESTful backend APIs with role-based access
                control, ensuring secure data management and separate
                administrative and customer-level operations.
              </p>
            </li>

            <li>
              <p>
                Implemented Pandit profile management, service listings,
                appointment scheduling, and product management features
                to support various platform operations.
              </p>
            </li>
          </ul>
          <p>
            <strong>Tech Stack:</strong> React.js, Next.js,
            Redux Toolkit, Axios, Node.js, Express.js, MySQL.
          </p>

          <a
            href="https://jipanditji.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
