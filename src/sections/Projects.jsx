  import React from "react";
  import ShinyText from "../components/ShinyText";
  import Folder from '../components/Folder';
  import './Projects.css'
  const Projects = () => {
    return (
      <section>
        <div className="shinytext2">
          <ShinyText text="Projects" disabled={false} speed={3} className='custom-class' />
        </div>
        <div className="myprojects">
          <div style={{ height: '600px',  }}>
            <Folder size={2.5} color="#5227FF" className="custom-folder" />
          </div>
        <div style={{ height: '600px', }}>
            <Folder size={2.5} color="#5227FF" className="custom-folder" />
          </div>  
        <div style={{ height: '600px', }}>
            <Folder size={2.5} color="#5227FF" className="custom-folder" />
          </div> 
        </div>
        
      </section>
    );
  };

  export default Projects;
