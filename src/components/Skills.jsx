import "./Skills.css";

function Skills() {
 const skills = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", size: "big" },

  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", size: "big" },

  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", size: "big" },

  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", size: "big" },

  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", size: "small" },

  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", size: "small" },

  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", size: "big" },

  { name: "SQLAlchemy", icon: "https://cdn-icons-png.flaticon.com/512/4248/4248443.png", size: "small" },

  { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", size: "small" },

  { name: "REST API", icon: "https://cdn-icons-png.flaticon.com/512/906/906175.png", size: "small" },

  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", size: "big" },

  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", size: "small" },

  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", size: "small" },

  { name: "Render", icon: "https://cdn.simpleicons.org/render/46E3B7", size: "small" },

  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/ffffff", size: "small" },

  { name: "Neon DB", icon: "https://avatars.githubusercontent.com/u/77690634?s=200&v=4", size: "small" },

  { name: "Cloud Deployment", icon: "https://cdn-icons-png.flaticon.com/512/4149/4149646.png", size: "big" },

  { name: "OOP", icon: "https://cdn-icons-png.flaticon.com/512/4248/4248443.png", size: "small" },

  { name: "Data Structures", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png", size: "small" },

  { name: "Problem Solving", icon: "https://cdn-icons-png.flaticon.com/512/4149/4149658.png", size: "small" }
];

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className={`skill-card ${skill.size}`} key={index}>
            <img src={skill.icon} alt={skill.name} />
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;