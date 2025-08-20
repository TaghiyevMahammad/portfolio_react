import React from "react";
import BlurText from '../components/BlurText';
import './Hero.css'
const Hero = () => {
    const handleAnimationComplete = () => {
  console.log('Animation completed!');
};
  return (
    <section>
      <div className="blurredtext">
        <BlurText
        text="Hi,That's me !"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={handleAnimationComplete}
        className="text-2xl mb-8"
        />
      </div>
    </section>
  );
};

export default Hero;
