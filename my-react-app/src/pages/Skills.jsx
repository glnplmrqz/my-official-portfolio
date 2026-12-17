import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <div className="page-content inner-page">
      <SectionHeading title="Skills & Technologies" />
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
    </div>
  );
}