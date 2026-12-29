import {ArrowUpRight } from "lucide-react";
import {FaGithub, FaLinkedin, FaTelegramPlane} from 'react-icons/fa';
import {IoMail} from 'react-icons/io5';
import { Link } from "react-router-dom";
import PixelTransition from "../components/PixelTransition";
import LogoLoop from "../components/LogoLoop";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import AnimatedContent from "../components/AnimatedContent";
import Antigravity from "../components/Antigravity";
import "../background-animation.css";
import TextType from "../components/TextType";

const skillLogos = skillGroups
  .flatMap(({ items }) =>
    items.map(({ name, image }) => ({
      src: image,
      alt: `${name} logo`,
      title: name,
    })),
  )
  .sort((a, b) => a.title.localeCompare(b.title));

const homeProjectTitles = [
  "Flow Resource Hub",
  "Brew Tayo Coffee Shop",
];

const homeProjects = homeProjectTitles.map((title) => {
  const project = projects.find((item) => item.title === title);
  if (!project) {
    throw new Error(
      `Homepage project "${title}" is missing from the project list.`,
    );
  }
  return project;
});

const certificateFiles = [
  "Frontend Developer (React).webp",
  "React (Basic).webp",
  "JavaScript Essentials 2.webp",
  "JavaScript Essentials 1.webp",
  "CSS Essentials.webp",
  "HTML Essentials.webp",
  "freeCodeCamp JavaScript Certification.webp",
  "Zuitt Bootcamp - Prompt Publish Flex Stand Out in the Job Market.webp",
  "freeCodeCamp Responsive Web Design.webp",
  "Basic Web Development Workshop - Certificate of Participation.webp",
  "Legacy Responsive Web Design V8.webp",
  "Foundational C Sharp with Microsoft Certificate.webp",
];

const certificates = certificateFiles.map((file) => ({
  title: file.replace(/\.webp$/i, ""),
  src: `/achievements/${encodeURI(file)}`,
}));

export default function Home() {
  return (
    <div className="home-page">
      {/* Full-page animated background */}
      <div className="antigravity-background">
        <Antigravity
          colors={["#5227FF", "#830000", "#ffd166", "#d6065d"]}
          colorMode="flow"
          count={900}
          magnetRadius={9}
          ringRadius={7}
          particleSize={0.36}
          autoAnimate
          clickRipple
          colorSpeed={0.05}
          particleShape="box"
          particleVariance={1}
          fieldMode="attract"
          fieldStrength={10}
          waveAmplitude={1}
          waveCount={3}
          waveSpeed={0.4}
          rotationSpeed={0}
          pulseSpeed={1.9}
          depthFactor={1}
          ambient={0.25}
          lerpSpeed={0.05}
          clickBurst
          interactive={false}
          intro
          lightMode={true}
        />
      </div>
      <div className="page-content">
        <AnimatedContent
          distance={140}
          direction="vertical"
          duration={1.7}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
          once={false}
        >
          <section className="hero-section">
            <div className="profile-row">
              <div className="avatar-frame">
                <PixelTransition
                  firstContent={
                    <div className="avatar-content avatar-front">
                      {" "}
                      <img
                        style={{ width: "100%", height: "100%" }}
                        src="/images/profile-avatar.jpg"
                        alt="Profile Avatar"
                      />
                    </div>
                  }
                  secondContent={
                    <div className="avatar-content avatar-back">
                      <img
                        src="/images/profile-pic.png"
                        style={{ width: "100%", height: "100%" }}
                        alt="Profile Pic"
                      />
                    </div>
                  }
                  gridSize={12}
                  pixelColor="#000000"
                  animationStepDuration={0.4}
                  once={false}
                  className="profile-pixel"
                />
              </div>
              <div className="profile-copy">
                <h2>Glen Paul Marquez</h2>
                <div className="profile-role">
                  <TextType
                    text={["Full-Stack Developer"]}
                    typingSpeed={75}
                    pauseDuration={1500}
                    deletingSpeed={50}
                    deleteMode="backspace"
                    typeEffect="none"
                    mistakes={0}
                    cursorStyle="none"
                    cursorGlide
                    showCursor
                    cursorColor="currentColor"
                    prefixColor="currentColor"
                    cursorBlinkDuration={0.5}
                    cursorCharacter="_"
                    prefix=""
                  >
                    {" "}
                  </TextType>
                </div>
                <div className="social-links">
                  <a
                    href="https://github.com/glnplmrqz"
                    aria-label="GitHub"
                    target="_blank"
                  >
                    <FaGithub size={20}/>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/glnplmrqz"
                    aria-label="LinkedIn"
                    target="_blank"
                  >
                    <FaLinkedin size={20}/>
                  </a>
                  <a
                    href="https://t.me/glnplmrqz"
                    aria-label="Telegram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTelegramPlane size={20}/>
                  </a>
                  <a
                    href="mailto:glenpaulmarquez01@gmail.com"
                    aria-label="Email"
                    target="_blank"
                  >
                    <IoMail size={20}/>
                  </a>
                </div>
              </div>
            </div>

            <h1 className="hero-title">
              Design. Build. <span>Optimize.</span>
            </h1>
            <p className="hero-description">
              I'm a currently a 4th year student at Colegio de Montalban. I am
              pursuing a{" "}
              <strong>
                Bachelor of Technology and Livelihood Education Major in
                Information and Communications Technology
              </strong>
              . My tech stacks includes{" "}
              <strong>HTML, CSS, JavaScript, React and Bootstrap</strong>. I
              enjoy turning ideas into functional, clean, responsive web
              solutions.
            </p>
            <a
              className="resume-button"
              href="https://drive.google.com/file/d/1SjJnZJsscyHlvPjLsdx_eEhTRYWt4hPW/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              View Resume <ArrowUpRight size={15} />
            </a>
          </section>
        </AnimatedContent>

        {/* Project Section */}
        <AnimatedContent
          distance={140}
          direction="horizontal"
          duration={1.7}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
          once={false}
        >
          <section
            className="home-projects"
            aria-labelledby="home-projects-heading"
          >
            <div className="home-section-heading">
              <h2 id="home-projects-heading">Projects</h2>
              <Link to="/projects" className="text-link">
                Explore projects <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="project-grid home-project-grid">
              {homeProjects.map(({ title, description, image, stack }) => (
                <Link
                  className="project-card home-project-card"
                  key={title}
                  to="/projects"
                  aria-label={`Explore ${title} and more projects`}
                >
                  <div className="project-visual">
                    <img src={image} alt="" loading="lazy" />
                  </div>
                  <div className="project-body">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="tag-row">
                      {stack.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </AnimatedContent>

        {/* Skills Secton */}
        <AnimatedContent
          distance={140}
          direction="vertical"
          duration={1.7}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
          once={false}
        >
          <section
            className="home-skills"
            aria-labelledby="home-skills-heading"
          >
            <div className="home-section-heading">
              <h2 id="home-skills-heading">Skills & Technologies</h2>
              <Link to="/skills" className="text-link">
                View skills <ArrowUpRight size={15} />
              </Link>
            </div>
            <LogoLoop
              logos={skillLogos}
              speed={75}
              logoHeight={48}
              gap={56}
              labels="below"
              pauseOnHover={false}
              scaleOnHover
              ariaLabel="Skills and technologies"
              className="home-skill-loop"
            />
          </section>
        </AnimatedContent>

        {/* Achievements Section */}
        <AnimatedContent
          distance={140}
          direction="horizontal"
          duration={1.7}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
          once={false}
        >
          <section
            className="home-certificates"
            aria-labelledby="home-certificates-heading"
          >
            <div className="home-section-heading">
              <h2 id="home-certificates-heading">Achievements</h2>
              <Link to="/achievements" className="text-link">
                Explore achievements <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="achievement-grid home-certificate-grid">
              {certificates.map(({ title, src }) => (
                <figure className="achievement-card" key={src}>
                  <a
                    className="achievement-image"
                    href={src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${title} certificate`}
                  >
                    <img
                      src={src}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>{title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </AnimatedContent>
      </div>
    </div>
  );
}