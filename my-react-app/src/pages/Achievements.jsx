import SectionHeading from "../components/SectionHeading";
import AnimatedContent from '../components/AnimatedContent';

const achievementFiles = [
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
  );
}