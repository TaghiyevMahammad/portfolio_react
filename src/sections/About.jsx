import React from "react";
import ShinyText  from '../components/ShinyText';
import './About.css'
import ScrollReveal from "../components/ScrollReveal";

const About = () => {
  return (
    <section>
      <div className="shinytext">
        <ShinyText text="About me" disabled={false} speed={3} className='custom-class' />
      </div>
      <div>
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
        >I am currently learning Full-Stack Development and exploring modern web technologies. Studying at UNEC, I am passionate about building efficient and user-friendly web applications while continuously improving my skills.
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
