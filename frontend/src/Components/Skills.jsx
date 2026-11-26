
import React from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", logo: "html5", color: "E34F26" },
      { name: "CSS3", logo: "css3", color: "1572B6" },
      { name: "JavaScript", logo: "javascript", color: "F7DF1E", logoColor: "black" },
      { name: "React.js", logo: "react", color: "61DAFB", logoColor: "black" },
      { name: "React Native", logo: "react", color: "61DAFB", logoColor: "black" },
      { name: "Next.js", logo: "nextdotjs", color: "000000" },
      { name: "Redux Toolkit", logo: "redux", color: "764ABC" },
      { name: "Tailwind CSS", logo: "tailwindcss", color: "06B6D4" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", logo: "nodedotjs", color: "339933" },
      { name: "Express.js", logo: "express", color: "000000" },
      { name: "RESTful APIs", logo: "fastapi", color: "009688" },
      { name: "JWT Authentication", logo: "jsonwebtokens", color: "000000" },
      { name: "MVC Architecture", logo: "modelviewcontroller", color: "555555" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", logo: "mongodb", color: "47A248" },
      { name: "MySQL", logo: "mysql", color: "4479A1" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", logo: "git", color: "F05032" },
      { name: "GitHub", logo: "github", color: "181717" },
      { name: "VS Code", logo: "visualstudiocode", color: "007ACC" },
      { name: "Postman", logo: "postman", color: "FF6C37" },
      { name: "Vercel", logo: "vercel", color: "000000" },
      { name: "Render", logo: "render", color: "46E3B7", logoColor: "black" },
      { name: "Jira", logo: "jira", color: "0052CC" },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2 className="sub-title">Technical Skills</h2>

      <div className="skills-container">
        {skillCategories.map((category) => (
          <div className="skill-category" key={category.title}>
            <h3>{category.title}</h3>

            <div className="github-skills">
              {category.skills.map((skill) => (
                <img
                  key={skill.name}
                  src={`https://img.shields.io/badge/${encodeURIComponent(skill.name)}-${skill.color}?style=for-the-badge&logo=${skill.logo}&logoColor=${skill.logoColor || "white"}`}
                  alt={skill.name}
                  title={skill.name}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
