import SectionHeading from "../components/SectionHeading";
import AnimatedContent from "../components/AnimatedContent";
import Antigravity from "../components/Antigravity";
import "../background-animation.css";

const achievementFiles = [
  "Frontend Developer (React).webp",
  "React (Basic).webp",
  "Prompt Engineering for Programmers - Writing Better Instructions for AI.webp",
  "Microsoft Copilot - Transforming Everyday Office Work with AI.webp",
  "Think Before You Click - Empowering Individuals Through Cybersecurity Awareness and Digital Protection.webp",
  "JavaScript Essentials 2.webp",
  "JavaScript Essentials 1.webp",
  "CSS Essentials.webp",
  "HTML Essentials.webp",
  "Digital Defense - Protecting Data, Devices, and Online Accounts.webp",
  "Java Basic.webp",
  "JavaScript Basic.webp",
  "CSS Basic.webp",
  "Google AI Educator 4.webp",
  "Google AI Educator 3.webp",
  "Google AI Educator 2.webp",
  "Google AI Educator 1.webp",
  "freeCodeCamp JavaScript Certification.webp",
  "GPTZERO WEBINAR SESSION.webp",
  "Zuitt Bootcamp - Prompt Publish Flex Stand Out in the Job Market.webp",
  "Ensuring Your Business Complies with the NPC While Using Digital Tools.webp",
  "Unlocking Smart Manufacturing Opportunities with DOST-MIRDC CUATRO.webp",
  "DOST RIZAL.webp",
  "Session 2 - PRESS START Game Dev Webinar 2026.webp",
  "Can You Still Work Without AI.webp",
  "Session 1 - PRESS START Game Dev Webinar 2026.webp",
  "DOST - Introduction to Google AI.webp",
  "freeCodeCamp Responsive Web Design.webp",
  "Legacy Responsive Web Design V8.webp",
  "WEBINAR SERIES ON PEDAGOGY OF EDUCATIONAL TECHNOLOGY.webp",
  "Basic Web Development Workshop - Certificate of Participation.webp",
  "Hackerrank Certificate.webp",
  "NEXTGURO AI.webp",
  "Creative Digitalization in Advertising and Marketing.webp",
  "Digital Safety.webp",
  "Artificial Intelligence for Education - Unlocking the Power of NotebookLM.webp",
  "Utilizing AI to Develop Interactive and Personalized.webp",
  "Foundational C Sharp with Microsoft Certificate.webp",
  "AI Class ASEAN.webp",
  "The AI-Assisted Researcher Optimizing Research Workflows.webp",
  "Artificial Intelligence in Action Research (Atlas.ti, Literature).webp",
  "Access, Awareness, Innovation and Security.webp",
  "Data Visualization Workshop (Jan 10) - Certificate of Participation.webp",
  "AI-SUPPORTED STUDENT ENGAGEMENT AND GAMIFIED QUIZZING WITH QUIZALIZE.webp",
  "BATCH 8 - HOUR OF CODE CERTIFICATION.webp",
  "AI-Powered Future Mastering Prompt Engineering in Generative AI Certification.webp",
];

const achievements = achievementFiles.map((file) => {
  const title = file.replace(/\.webp$/i, "");
  const src = `/achievements/${encodeURI(file)}`;

  return { title, src };
});

export default function Achievements() {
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
        <SectionHeading
          title="Achievements"
          description="Certificates, training, and event participation."
        />
        <AnimatedContent
          distance={140}
          direction="vertical"
          duration={1.4}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="achievement-grid">
            {achievements.map(({ title, src }) => (
              <figure className="achievement-card" key={src}>
                <a
                  className="achievement-image"
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${title} image in a new tab`}
                >
                  <img src={src} alt={title} loading="lazy" decoding="async" />
                </a>
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
}