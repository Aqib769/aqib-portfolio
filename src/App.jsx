import { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";
import aqib from "./assets/aqib.jpeg";
 function App() {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
   .sendForm(
  "service_hk78rhj",
   "template_1y8msfl",
  form.current,
  {
    publicKey: "RC4nXK5wZaBDSNYs7",
  }
)
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Message could not be sent.");
          console.log(error);
        }
      );
  };

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>


      {/* ================= HOME ================= */}
      <section id="home" className="hero">

        <img
          src={aqib}
          alt="Aqib Baig"
          className="profile-photo"
        />

        <h1>Aqib Baig</h1>

        <p className="subtitle">
          B.Tech CSE Graduate | Frontend Developer
        </p>

        <div className="social-buttons">

          <a href="mailto:aqibmirza838@gmail.com">
            <button type="button">
              Gmail
            </button>
          </a>

          <a
            href="https://github.com/Aqib769/"
            target="_blank"
            rel="noreferrer"
          >
            <button type="button">
              GitHub
            </button>
          </a>

          <a
            href="https://linkedin.com/in/mirza-aqib-a9b5b922a/"
            target="_blank"
            rel="noreferrer"
          >
            <button type="button">
              LinkedIn
            </button>
          </a>

        </div>
      </section>


      {/* ================= ABOUT ================= */}
      <section id="about">

        <h2>About Me</h2>

        <p>
          I am a B.Tech Computer Science graduate with an interest in
          software development and technology. I have worked on Python-based
          projects and also work with HTML, CSS, JavaScript, and React.
        </p>

      </section>


      {/* ================= SKILLS ================= */}
      <section id="skills">

        <h2>Skills</h2>

        <div className="skills">
          <span>Python</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Tkinter</span>
          <span>SQLite</span>
          <span>Scikit-learn</span>
        </div>

      </section>


      {/* ================= PROJECTS ================= */}
      <section id="projects">

        <h2>Projects</h2>

        <div className="projects">

          {/* Project 1 */}
          <div className="project-card">

            <h3>
              Library Management System
            </h3>

            <p className="tech-stack">
              Python • Tkinter • SQLite
            </p>

            <p>
              A Python-based application for managing books
              and library records using Tkinter and SQLite.
            </p>

            <a
              href="https://github.com/Aqib769/Library-Management-System"
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              View on GitHub
            </a>

          </div>


          {/* Project 2 */}
          <div className="project-card">

            <h3>
              Smartphone Addiction Classification
            </h3>

            <p className="tech-stack">
              Python • Machine Learning • Scikit-learn
            </p>

            <p>
              A machine learning model developed using Python
              and Scikit-learn to classify smartphone addiction.
            </p>

            <a
              href="https://github.com/Aqib769/Smartphone-Addiction-Classification"
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              View on GitHub
            </a>

          </div>


          {/* Project 3 */}
          <div className="project-card">

            <h3>
              Python Virus Blocker
            </h3>

            <p className="tech-stack">
              Python • Tkinter • Hashlib • Psutil
            </p>

            <p>
              A Python-based application designed to scan
              and detect suspicious files.
            </p>

            <a
              href="https://github.com/Aqib769/Python-Virus-Blocker"
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              View on GitHub
            </a>

          </div>

        </div>
      </section>


      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="contact"
      >

        <h2>Contact Me</h2>

        <p>
          Have a question or opportunity?
          Send me a message.
        </p>


        {/* Contact Form */}
        
<form ref={form} className="contact-form" onSubmit={sendEmail}>         
   <input
            type="text"
           name="user_name"         
           placeholder="Your Name"
            required
          />


          {/* Email */}
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />


          {/* Message */}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>


          {/* Send Button */}
          <button type="submit">
            Send Message
          </button>

        </form>


      </section>


      {/* ================= FOOTER ================= */}
      <footer className="footer">

        <p>
          © 2026 Aqib Baig | Built with React
        </p>

      </footer>

    </div>
  );
}

export default App;