import { Navbar } from './components/Navbar';
import GradientWaves from './components/GradientWaves';
import { EdgeDrawer, useEdgeDrawer } from './components/EdgeDrawer';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { About } from './sections/About';
import { Contact } from './sections/Contact';

function App() {
  const drawer = useEdgeDrawer();

  return (
    <div className="min-h-screen">
      {/* Fondo de olas fijo. Es negro de base para que la foto del Hero (mix-blend screen) siga fundiéndose. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-black">
        <GradientWaves
          horizonColor="#5227FF"
          waveColor="#FF9FFC"
          crestColor="#FFFFFF"
          speed={0.4}
          amplitude={2.5}
          relief={1}
          lightAngle={120}
          mouseInteraction
          swellOnClick
          lightMode={false}
          waveScale={0.6}
          waveRatio={0.9}
          swell={35}
          turbulence={20}
          tilt={64}
          zoom={1}
          height={5.5}
          fogDepth={15}
          sheen={0}
          brightness={1}
          opacity={1}
          grain={0.2}
          quality="medium"
          intro
          parallaxStrength={0.5}
          mouseStrength={0.6}
          dpr={1.5}
        />
        {/* Oscurece un poco las olas para que el texto se lea bien */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <Navbar onOpenProfile={drawer.openPinned} profileOpen={drawer.open} />
      <EdgeDrawer {...drawer} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
