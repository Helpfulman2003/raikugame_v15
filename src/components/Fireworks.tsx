import React, { useEffect, useRef, useState } from 'react';

interface FireworksProps {
  active: boolean;
}

declare global {
  interface Window {
    Fireworks: any;
  }
}

const Fireworks: React.FC<FireworksProps> = ({ active }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fwRef = useRef<any>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    // Check if script is already present
    if (window.Fireworks) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/fireworks-js@2.x/dist/index.umd.js";
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);

    return () => {
      // document.body.removeChild(script); // Keep it loaded
    };
  }, []);

  useEffect(() => {
    if (!scriptLoaded || !containerRef.current) return;

    if (!fwRef.current) {
        const FWClass = window.Fireworks.default || window.Fireworks;
        fwRef.current = new FWClass(containerRef.current, {
            opacity: 0.7,
            particles: 200,
            explosion: 7,
            intensity: 70,
            hue: { min: 70, max: 90 }
        });
    }

    if (active) {
      fwRef.current.start();
    } else {
      fwRef.current.stop();
    }
  }, [active, scriptLoaded]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        width: '100vw',
        height: '100vh'
      }}
    />
  );
};

export default Fireworks;
