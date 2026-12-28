import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import AnimatedContent from "../components/AnimatedContent";
import Antigravity from "../components/Antigravity";
import "../background-animation.css";

const projects = [
  {
    title: "Flow Resource Hub",
    description:
      "Flow Resource Hub is a student-focused productivity resource directory that brings together useful websites and digital tools in one convenient platform. It helps students discover online resources for learning, research, note-taking, designing, writing, and managing their academic activities. Whether you're working on an assignment, conducting research, creating a presentation, or organizing your study schedule, Flow Resource Hub makes it easier to find the right tools.",
    image: "/projects/flow-resource-hub.png",
    stack: ["React", "Bootstrap"],
    liveUrl: "https://flow-resource-hub.vercel.app/",
    sourceUrl: "https://github.com/glnplmrqz/flow-resource-hub",
  },

  {
    title: "Brew Tayo Coffee Shop",
    description:
      "A simple web project built using HTML, CSS, and JavaScript only. This project demonstrates a basic front-end setup without frameworks or libraries — just pure, beginner-friendly code. Brew Tayo is a website designed to showcase a coffee-inspired theme. It focuses on clean layout, simple styling, and interactive elements powered by vanilla JavaScript.",
    image: "/projects/brew-tayo.png",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://glnplmrqz.github.io/brew-tayo/",
    sourceUrl: "https://github.com/glnplmrqz/brew-tayo",
  },

  {
    title: "GLGMNHS Mock-up Website",
    description:
      "A modern and responsive school website mock-up for General Licerio Geronimo Memorial National High School (GLGMNHS). This project is created as a frontend web design and development mock-up, focusing on modern UI/UX, responsive layouts, school branding, and accessible navigation.",
    image: "/projects/glgmnhs.png",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://glnplmrqz.github.io/glgmnhs-mock-up/",
    sourceUrl: "https://github.com/glnplmrqz/glgmnhs-mock-up",
  },

  {
    title: "Coffee Shop POS System",
    description:
      "A simple, lightweight Point of Sale (POS) system for coffee shops built with Python and Tkinter. No database required - perfect for small businesses or learning purposes.",
    image: "/projects/Coffee Shop.png",
    stack: ["Python"],
    sourceUrl: "https://github.com/glnplmrqz/coffee-shop-pos",
  },

  {
    title: "Colegio de Montalban Mock-up Website",
    description:
      "This project is a mock-up website designed for Colegio de Montalban, created to demonstrate fundamental web development skills and best practices. It highlights responsive design, clean UI, and interactive features using pure HTML, CSS, and JavaScript. The goal is to showcase how modern web technologies can be applied to build professional, accessible, and fast-loading",
    image: "/projects/cdm-mock.png",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://glnplmrqz.github.io/cdm-website-project/",
    sourceUrl: "https://github.com/glnplmrqz/cdm-website-project",
  },

  {
    title: "First Website Project",
    description:
      "A responsive website project for the Asian Institute of Computer Studies (AICS) - Montalban Branch Senior High School (SHS) department. Built as a practice project to demonstrate web development skills.",
    image: "/projects/website-shs.png",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://glnplmrqz.github.io/website-shs/",
    sourceUrl: "https://github.com/glnplmrqz/website-shs",
  },
];

export default function Projects() {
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
      <div className="page-content inner-page">
        <SectionHeading title="Projects" />
        <AnimatedContent
          distance={140}
          direction="vertical"
          duration={1.4}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="project-grid-bootstrap row g-3">
            {projects.map((p) => (
              <div className="col-12 col-md-6 d-flex" key={p.title}>
                <article className="project-card d-flex flex-column h-100 w-100">
                  <div className="project-visual">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-body d-flex flex-column flex-grow-1">
                    <h2>{p.title}</h2>
                    <p className="mb-3">{p.description}</p>
                    <div className="tag-row mt-auto mb-3">
                      {p.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          aria-label="Project link"
                          target="_blank"
                        >
                          <ArrowUpRight size={16} /> Live Preview
                        </a>
                      )}
                      {p.sourceUrl && (
                        <a
                          href={p.sourceUrl}
                          aria-label="GitHub repository"
                          target="_blank"
                        >
                          <Github size={16} /> Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
}