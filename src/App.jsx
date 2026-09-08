import { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

function App() {
const form = useRef();

const projects = [
{
number: "01",
title: "Library Management System",
technology: "Python • Tkinter • SQLite",
description:
"An application for managing books and library records.",
link: "https://github.com/Aqib769/Library-Management-System",
},
{
number: "02",
title: "Smartphone Addiction Classification",
technology: "Python • Machine Learning",
description:
"A machine-learning project for classifying smartphone addiction.",
link: "https://github.com/Aqib769/Smartphone-Addiction-Classification",
},
{
number: "03",
title: "Python Virus Blocker",
technology: "Python • Tkinter • Hashlib",
description:
"A security application for scanning and detecting suspicious files.",
link: "https://github.com/Aqib769/Python-Virus-Blocker",
},
{
number: "04",
title: "Nexora",
technology: "React • JavaScript • CSS",
description:
"A website development platform with services, demos and a client requirement form.",
link: "https://nexora-seven-jet.vercel.app/",
},
];

const sendEmail = (event) => {
event.preventDefault();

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
() => {
alert("Message could not be sent.");
}
);
};

return (
<div className="portfolio">

{/* Background decoration */}
<div className="background-glow glow-one"></div>
<div className="background-glow glow-two"></div>

{/* Navbar */}
<nav className="navbar">
<a href="#home" className="nav-logo">
AB
</a>

<div className="nav-links">
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
</div>
</nav>

<main>

{/* Home */}
<section id="home" className="hero">

<div className="hero-content">

<p className="hero-label">
FRONTEND DEVELOPER
</p>

<h1>
Aqib <span>Baig</span>
</h1>

<p className="hero-description">
I build modern, responsive and user-friendly websites
using React, JavaScript, HTML and CSS.
</p>

<div className="hero-buttons">

<a href="#projects" className="primary-button">
View Projects
</a>

<a href="#contact" className="secondary-button">
Contact Me
</a>

</div>
<div className="available-badge">
<span></span>
Available for opportunities
</div>

</div>

</section>


{/* About */}
<section id="about" className="content-section">

<div className="section-heading">
<p>01 — ABOUT</p>
<h2>Creating practical digital experiences.</h2>
</div>

<div className="about-content">

<p>
I am a B.Tech Computer Science graduate with an interest
in software development and modern web technologies.
</p>

<p>
I have worked on Python projects and currently build
responsive websites using HTML, CSS, JavaScript and React.
</p>

</div>

</section>


{/* Skills */}
<section id="skills" className="content-section">

<div className="section-heading">
<p>02 — SKILLS</p>
<h2>Technologies I work with.</h2>
</div>

<div className="skills">
<span>HTML</span>
<span>CSS</span>
<span>JavaScript</span>
<span>React</span>
<span>Python</span>
<span>Tkinter</span>
<span>SQLite</span>
<span>Scikit-learn</span>
</div>

</section>


{/* Projects */}
<section id="projects" className="content-section">

<div className="section-heading">
<p>03 — SELECTED WORK</p>
<h2>Projects I have built.</h2>
</div>

<div className="projects-grid">

{projects.map((project) => (
<article
className="project-card"
key={project.number}
>

<div className="project-top">
<span className="project-number">
  {project.number}
</span>

<a
  href={project.link}
  target="_blank"
  rel="noreferrer"
  className="project-arrow"
  aria-label={`Open ${project.title}`}
>
  ↗
</a>
</div>

<div className="project-info">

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
className="project-button"
>
View Project
</a>

</article>
))}

</div>

</section>


{/* Contact */}
<section
id="contact"
className="content-section contact-section"
>

<div className="section-heading">
<p>04 — CONTACT</p>
<h2>Let’s work together.</h2>
</div>

<form
ref={form}
className="contact-form"
onSubmit={sendEmail}
>

<input
type="text"
name="user_name"
placeholder="Your name"
required
/>

<input
type="email"
name="user_email"
placeholder="Your email"
required
/>

<textarea
name="message"
placeholder="Write your message"
rows="5"
required
></textarea>

<button type="submit">
Send Message
</button>

</form>

<div className="contact-links">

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

<a href="mailto:aqibmirza838@gmail.com">
Gmail
</a>

</div>

</section>

</main>

<footer className="footer">
<p>© 2026 Aqib Baig</p>
<p>Built with React</p>
</footer>

</div>
);
}

export default App;