  import React from "react";
  import ShinyText from "../components/ShinyText";
  import MagicBento from '../components/MagicBento';

  import './Projects.css'
  const Projects = () => {
    return (
      <section>
        <div className="shinytext">
          <ShinyText text="Projects" disabled={false} speed={3} className='custom-class' />
        </div>
            <div className="magicbento">
              <MagicBento 
      textAutoHide={true}
      enableStars={true}
      enableSpotlight={true}
      enableBorderGlow={true}
      enableTilt={true}
      enableMagnetism={true}
      clickEffect={true}
      spotlightRadius={300}
      particleCount={12}
      glowColor="132, 0, 255"
    />
            </div>
      </section>
    );
  };

  export default Projects;
