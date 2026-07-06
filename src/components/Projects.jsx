import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">My Projects</h2>

      {/* 🔹 Project 1 */}
      <div className="project-row">
        <div className="project-image">
          <img
            src="https://images.unsplash.com/photo-1563986768609-322da13575f3"
            alt="Phishing Detection"
          />
        </div>

        <div className="project-content">
          <h3>Phishing Website Detection System</h3>

          <p>
            Developed a Python-based phishing website detection system that
            classifies URLs as legitimate or phishing using machine learning
            algorithms and feature engineering techniques.
          </p>

          <p>
            Implemented real-time email alerts using SMTP and achieved over
            86% prediction accuracy through data preprocessing and model
            evaluation.
          </p>

          <div className="tech-stack">
            <span>Python</span>
            <span>Machine Learning</span>
            <span>SQL</span>
            <span>SMTP</span>
          </div>
        </div>
      </div>

      {/* 🔹 Project 2 */}
      <div className="project-row reverse">
        <div className="project-image">
          <img
            src="https://images.unsplash.com/photo-1586281380117-5a60ae2050cc"
            alt="AI Employability System"
          />
        </div>

        <div className="project-content">
          <h3>AI Employability System</h3>

          <p>
            Developed a full-stack web application that helps job seekers
            analyze resumes using ATS evaluation and role-based job matching.
          </p>

          <p>
            Implemented ATS Resume Checker, Job Match Analysis, resume skill
            extraction, missing skill detection, personalized recommendations,
            and deployed the application using Docker, Render, and Vercel.
          </p>

          <div className="tech-stack">
            <span>React.js</span>
            <span>FastAPI</span>
            <span>Python</span>
            <span>SQLAlchemy</span>
            <span>PostgreSQL</span>
            <span>Docker</span>
            <span>Render</span>
            <span>Vercel</span>
            <span>Git</span>
            <span>GitHub</span>
          </div>
        </div>
      </div>

      {/* 🔹 Project 3 */}
      <div className="project-row">
        <div className="project-image">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            alt="Library Management"
          />
        </div>

        <div className="project-content">
          <h3>Full Stack Library Management System</h3>

          <p>
            Built a responsive web-based Library Management System using
            React.js with REST API integration and role-based authentication
            for Admin and User.
          </p>

          <p>
            Implemented secure CRUD operations for managing books, users,
            and transactions while ensuring seamless frontend–backend
            communication.
          </p>

          <div className="tech-stack">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>REST API</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Projects;