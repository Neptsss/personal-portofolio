import Section from "../Components/Section";
import SkillCard from "../Components/SkillCard";

import { skillList } from "../data/skills";

interface SkillsProps {
  activeSection: string
}

export default function Skills({ activeSection }: SkillsProps) {
  

  return (
    <Section
      title="Keahlian"
      children={
        <div className="grid md:grid-cols-2 grid-cols-1 content-stretch gap-8">
          {
            skillList.map((item, index) => (
              <SkillCard key={index} type={item.type} skills={item.skills} delay={item.delay} enabled={activeSection === 'skills'} speed={item.speed} />
            ))
          }
        </div>
      }
    />
  );
}
