import "./App.css";

function App() {
  const projects = [
    {
      number: "01",
      title: "Library Management System",
      technology: "Python • Tkinter • SQLite",
      description:
        "A desktop application for managing books and library records.",
      link: "https://github.com/Aqib769/Library-Management-System",
    },
    {
      number: "02",
      title: "Smartphone Addiction Classification",
      technology: "Python • Machine Learning • Scikit-learn",
      description:
        "A machine-learning project that classifies smartphone addiction patterns.",
      link: "https://github.com/Aqib769/Smartphone-Addiction-Classification",
    },
    {
      
      number: "03",
      title: "Python Virus Blocker",
      technology: "Python • Tkinter • Hashlib • Psutil",
      description:
        "A security application designed to scan and detect suspicious files.",
      link: "https://github.com/Aqib769/Python-Virus-Blocker",
    },
    {
      number: "04",
      title: "Nexora",
      technology: "React • JavaScript • CSS",
      description:
        "A website development platform where clients can explore services, view live demos and submit their website requirements.",
      link: "https://nexora-seven-jet.vercel.app/",
    }
  ];

  return (
    <div className="cinematic-portfolio">

      {/* Background grain effect */}
      <div className="noise"></div>

      {/* Navbar */}
      <header className="topbar">
        <a href="#home" className="logo">
          AB
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>

        {/* Home Section */}
        <section id="home" className="hero">

          <div className="red-light red-light-one"></div>
          <div className="red-light red-light-two"></div>

          <p className="small-heading">
            FRONTEND DEVELOPER • NEW DELHI
          </p>

          <h1 className="main-title">
            <span>AQIB</span>
            <span>BAIG</span>
          </h1>

          <div className="hero-bottom">
            <p>
              I build responsive web experiences with clean interfaces
              and thoughtful interactions.
            </p>

            <a
              href="#projects"
              className="round-button"
              aria-label="View projects"
            >
              ↓
            </a>
          </div>

          <div className="scroll-text">
            SCROLL TO EXPLORE
            <span></span>
          </div>

        </section>


        {/* About Section */}
        <section id="about" className="about-section">

          <div className="section-name">
            <span>01</span>
            ABOUT
          </div>

          <div className="about-grid">

            <h2>
              CODE WITH CLARITY.
              <br />
              <span>DESIGN WITH INTENT.</span>
            </h2>

            <div className="about-content">

              <p>
                I am a B.Tech Computer Science graduate focused on
                frontend development. I create responsive and practical
                websites using HTML, CSS, JavaScript and React.
              </p>

              <div className="skills">
                <span>React</span>
                <span>JavaScript</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>Python</span>
                <span>UI Development</span>
              </div>

            </div>
          </div>

        </section>


        {/* Projects Section */}
        <section id="projects" className="projects-section">

          <div className="section-name">
            <span>02</span>
            SELECTED WORK
          </div>

          <div className="projects-list">

            {projects.map((project) => (
              <article
                className="project"
                key={project.number}
              >

                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-content">

                  <p className="technology">
                    {project.technology}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                  aria-label={`Open ${project.title} on GitHub`}
                >
                  ↗
                </a>

              </article>
            ))}

          </div>
        </section>


        {/* Contact Section */}
        <section id="contact" className="contact-section">

          <div className="section-name">
            <span>03</span>
            CONTACT
          </div>

          <p className="small-heading">
            HAVE A PROJECT OR OPPORTUNITY?
          </p>

          <h2>
            LET'S BUILD
            <br />
            <span>SOMETHING REAL.</span>
          </h2>

          <a
            href="mailto:aqibmirza838@gmail.com"
            className="email-link"
          >
            aqibmirza838@gmail.com
            <span>↗</span>
          </a>

          <div className="social-links">

            <a
              href="https://github.com/Aqib769/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/mirza-aqib-a9b5b922a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="footer">
        <span>© 2026 AQIB BAIG</span>

        <a href="#home">
          BACK TO TOP ↑
        </a>
      </footer>

    </div>
  );
}

export default App;