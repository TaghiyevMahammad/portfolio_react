import './App.css';
import LightRays  from './components/LightRays';
import GooeyNav from './components/GooeyNav';
import BlurText from "./sections/BlurText";

function App() {
  const items = [
  { label: "About", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Home", href: "#" },
  { label: "Skills", href: "#" },
  { label: "Contact", href: "#" },
];
  const handleAnimationComplete = () => {
  console.log('Animation completed!');
};
  return (
    <div className='App'>
              <div style={{ width: '100%', height: '800px', position: 'absolute' }}>
      <LightRays
        raysOrigin="top-center"
        raysColor="#00ffff"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
        className="custom-rays"
      />
    </div>
    <div style={{ height: '600px', position: 'relative' }}>
  <GooeyNav
    items={items}
    particleCount={15}
    particleDistances={[90, 10]}
    particleR={100}
    initialActiveIndex={2}
    animationTime={600}
    timeVariance={300}
    colors={[1, 2, 3, 1, 2, 3, 1, 4]}
  />
</div >
    <BlurText 
  text="Hi,That's me !"
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="centered-text"
/>
    
    </div>
  );
}

export default App;
