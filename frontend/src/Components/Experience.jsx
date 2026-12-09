
const Experience = () => {
  return (
    <div className="experience">
      <div className="experience-text">
        <h2 className="sub-title">Experience</h2>

        <div className="experience-item">
          <h3>CBBC Wonders Pvt. Ltd. [ JiPanditJi ]</h3>

          <p className="experience-role">
            Full Stack Developer | May 2026 – Present
          </p>

          <p className="experience-location">
            Noida, Uttar Pradesh
          </p>

          <ul>
            <li>
              <p>
                Built and maintained production-level platforms for{" "}
                <strong>Online Puja Booking</strong> and{" "}
                <strong>Satvik Store E-commerce</strong>, supporting real
                users with responsive, scalable web applications.
              </p>
            </li>

            <li>
              <p>
                Delivered end-to-end booking management, product catalog,
                shopping cart, and order workflows, streamlining the user
                journey from search to checkout.
              </p>
            </li>

            <li>
              <p>
                Designed secure backend APIs with role-based access
                control, improving data protection and reducing
                unauthorized-access risk across services.
              </p>
            </li>

            <li>
              <p>
                Implemented Pandit profile management, service listings,
                appointment scheduling, and product management features,
                directly enhancing customer experience and platform
                usability.
              </p>
            </li>

            <li>
              <p>
                Integrated frontend components with backend REST APIs
                using Axios and Redux Toolkit, ensuring efficient data
                fetching and centralized state management across the
                application.
              </p>
            </li>

            <li>
              <p>
                Developed reusable UI components and responsive layouts
                using React.js and Next.js, improving code maintainability
                and providing a consistent user experience across devices.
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

export default Experience;
