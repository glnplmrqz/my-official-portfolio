import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/skills";
import AnimatedContent from "../components/AnimatedContent";
import Antigravity from "../components/Antigravity";
import "../background-animation.css";

export default function Skills() {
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
        <SectionHeading title="Skills & Technologies" />
        <AnimatedContent
          distance={140}
          direction="vertical"
          duration={1.4}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          {skillGroups.map(({ name, items }) => (
            <section className="skill-group" key={name}>
              <h2 className="text-center">{name}</h2>
              <div className="skill-grid">
                {items.map(({ name: itemName, Icon, image, color }) => (
                  <div className="skill-card" key={itemName}>
                    <div
                      className="skill-logo"
                      style={{ color }}
                      aria-hidden="true"
                    >
                      {image ? (
                        <img src={image} alt="" />
                      ) : (
                        Icon && <Icon size={22} />
                      )}
                    </div>
                    <span>{itemName}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </AnimatedContent>
      </div>
    </div>
  );
}