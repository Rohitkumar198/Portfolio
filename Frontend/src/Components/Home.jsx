import { useEffect } from "react";
import Typed from "typed.js";
import img from "../../public/img.png";

const Home = () => {
  useEffect(() => {
    const typed = new Typed(".Typing-text", {
      strings: ["Full-Stack MERN Developer"],
      typeSpeed: 100,
      backSpeed: 70,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1>Hello, It's Me</h1>
        <h1 id="name">Rohit Kumar</h1>
        <h3>
          And I'm a <span className="Typing-text"></span>
        </h3>

        <p id="para">
       Full Stack Developer Intern at CBBC Wonders Pvt. Ltd. with hands-on experience building scalable, production-ready
       web applications using the MERN Stack and Next.js. Skilled in developing responsive user interfaces, secure backend APIs,
       RESTful services, and JWT-based authentication and authorization. Experienced in the complete software development
       lifecycle, from database design to deployment, while collaborating with cross-functional teams using Git and Jira to deliver
       reliable, user-centric applications.
        </p>

        <div className="home-sci">
          <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i className="fa-brands fa-instagram"></i></a>
          <a href="#"><i className="fa-brands fa-whatsapp"></i></a>
          <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
        </div>

        <a href="#about" className="btn-box">More About Me</a>
      </div>


      <div
        id="img-sec"
        style={{ backgroundImage: `url(${img})` }}
      ></div>
    </section>
  );
};

export default Home;
