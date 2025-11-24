import React, { useEffect, useState } from 'react';
import { NounsBee } from './NounsBee';
import { Button } from './Button';
import { ArrowDown, Quote } from 'lucide-react';
import { BlockCard } from './BlockCard';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(1000);
  const [windowWidth, setWindowWidth] = useState(1000);

  useEffect(() => {
    // Initial size
    setWindowHeight(window.innerHeight);
    setWindowWidth(window.innerWidth);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    const handleResize = () => {
        setWindowHeight(window.innerHeight);
        setWindowWidth(window.innerWidth);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleScrollClick = () => {
    const element = document.getElementById('interviews-section');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const interviews = [
    {
        name: "María G.",
        role: "Apicultora en Biobío",
        quote: "Antes gastaba días explicando por qué mi miel es pura. Ahora la web muestra la trazabilidad y los clientes pagan felices el precio justo.",
        color: "bg-nounBlue"
    },
    {
        name: "Jorge L.",
        role: "Mieles del Sur",
        quote: "Los bancos no me daban crédito por falta de historial. Con el registro de ventas en blockchain de BeeNouns, pude demostrar mis ingresos reales.",
        color: "bg-green-400"
    },
    {
        name: "Familia R.",
        role: "3ra Generación",
        quote: "No entendíamos nada de tecnología. BeeNouns nos hizo la página profesional en lo que tardamos en tomarnos un mate.",
        color: "bg-nounRed"
    }
  ];

  // --- HERO BEE FLIGHT LOGIC (Descend & Hide) ---
  // The bee moves down with the scroll (translateY ~ scrollY).
  // This keeps it visually on screen while the "Interviews" section rises up to cover it.
  
  // Horizontal drift (Right)
  const heroTx = scrollY * 0.3; 
  
  // Vertical movement (Down)
  // We multiply by slightly more than 1.0 to make it move down the viewport slowly
  // while the page scrolls up.
  const heroTy = scrollY * 1.1; 
  
  const heroRotate = scrollY * 0.1; // Gentle rotation
  const heroScale = 1 - (scrollY * 0.0005); // Slight shrink for perspective

  // --- BOTTOM BEE LOGIC (Hive Breach) ---
  // Trigger animation when nearing the bottom
  const triggerPoint = windowHeight * 0.6; 
  const showBottomBee = scrollY > triggerPoint;

  return (
    <div className="relative bg-nounYellow w-full overflow-hidden">
      
      {/* Background: Seamless Honeycomb Pattern */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 z-0" 
           style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='56' height='100' viewBox='0 0 56 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 66 L0 50 L0 16 L28 0 L56 16 L56 50 L28 66 L28 100' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E")`,
               backgroundSize: '56px 100px'
           }}>
      </div>

      {/* Main Hero Section */}
      {/* z-10 ensures it is below the Interviews section (z-20) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-4 pb-40 relative z-10">
        <div className="text-center max-w-4xl space-y-8 relative">
            
            {/* 
              HERO BEE: Descends with scroll 
            */}
            <div 
              className="flex justify-center mb-6 z-20"
              style={{
                transform: `translate(${heroTx}px, ${heroTy}px) scale(${heroScale}) rotate(${heroRotate}deg)`,
                transition: 'transform 0.05s linear', // Quick response to scroll
                pointerEvents: 'none' // Don't block clicks when it overlays buttons
              }}
            >
                <div className="animate-float">
                  <NounsBee className="w-48 md:w-64 h-auto drop-shadow-2xl" />
                </div>
            </div>

            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4 pixel-font relative z-10">
            Bee<span className="text-nounRed">Nouns</span>
            </h1>
            
            <div className="inline-block transform rotate-1 hover:rotate-0 transition-transform duration-300 z-10 relative">
                <p className="text-xl md:text-3xl font-bold bg-white border-4 border-black p-4 shadow-hard">
                TU MIEL. TU WEB. <span className="text-nounRed">GRATIS.</span>
                </p>
            </div>
            
            {/* Text container */}
            <div className="relative z-10 max-w-2xl mx-auto mt-8">
                <div className="bg-white border-4 border-black p-6 shadow-hard transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <p className="text-lg md:text-xl font-bold leading-relaxed text-black">
                    Los apicultores desconfían de la tecnología. Nosotros confiamos en ti.
                    <br className="mb-4 md:mb-0"/>
                    Intercambiamos una <strong>Página Web Profesional</strong> por 5 minutos de tu tiempo para entender tus problemas reales.
                    </p>
                </div>
            </div>

            <div className="pt-8 relative z-10">
            <Button onClick={onStart} className="text-2xl animate-pulse hover:animate-none">
                COMENZAR EL INTERCAMBIO
            </Button>
            </div>
        </div>

        <button 
            onClick={handleScrollClick}
            className="absolute bottom-8 animate-bounce cursor-pointer p-2 hover:bg-black hover:bg-opacity-10 rounded-full transition-colors z-20"
            aria-label="Ver más información"
        >
            <ArrowDown size={48} strokeWidth={3} />
        </button>
      </section>

      {/* Interviews Section */}
      {/* z-20 and solid background ensures it covers the Hero Bee as it slides up */}
      <section id="interviews-section" className="py-24 px-4 relative z-20 border-t-4 border-black bg-nounYellow">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black uppercase pixel-font mb-4">
                    Voces de la Colmena
                </h2>
                <p className="text-xl font-bold">Historias reales de apicultores que ya dieron el salto.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {interviews.map((interview, index) => (
                    <BlockCard key={index} className="bg-white flex flex-col relative h-full">
                        <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 border-4 border-black ${interview.color} shadow-hard-sm flex items-center justify-center`}>
                            <Quote size={20} className="text-white fill-current" />
                        </div>
                        <div className="pt-8 flex-grow flex flex-col justify-between">
                            <p className="text-lg font-medium italic mb-6">"{interview.quote}"</p>
                            <div className="border-t-2 border-black pt-4">
                                <p className="font-black uppercase text-lg">{interview.name}</p>
                                <p className="text-sm font-bold text-gray-600">{interview.role}</p>
                            </div>
                        </div>
                    </BlockCard>
                ))}
            </div>

            <div className="mt-24 text-center flex flex-col md:flex-row items-center justify-center gap-6 relative min-h-[200px] mb-32 md:mb-0">
                 <p className="text-2xl font-black uppercase">¿Listo para modernizar tu apiario?</p>
                 
                 <div className="relative group">
                    <Button onClick={onStart} variant="secondary" className="relative z-10">
                        QUIERO MI WEB AHORA
                    </Button>
                    
                    {/* 
                        THE BURSTING BEE (Bottom)
                        Responsive positioning: 
                        - Mobile: Below the button, centered
                        - Desktop: Right of the button, centered vertically
                    */}
                    <div 
                        className={`
                            absolute z-0 w-48 h-48 pointer-events-none md:pointer-events-auto
                            /* Mobile Position: Centered below */
                            left-1/2 -translate-x-1/2 top-full mt-4
                            /* Desktop Position: Right Side */
                            md:left-[105%] md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:mt-0
                        `}
                    >
                         {/* Animation Wrapper: Handles the Reveal Effect */}
                         <div className={`
                            w-full h-full flex items-center justify-center transition-all duration-700 ease-out
                            ${showBottomBee 
                                ? 'opacity-100 translate-y-0 md:translate-x-0' 
                                : 'opacity-0 translate-y-8 md:translate-y-0 md:-translate-x-10'
                            }
                         `}>
                             {/* The "Hole" in the background (Hexagon SVG) */}
                             <svg 
                                viewBox="0 0 100 100" 
                                className="absolute w-40 h-40 drop-shadow-sm transform rotate-90"
                                style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.5))' }}
                             >
                                {/* Dark Hexagon Hole with Honey Border */}
                                <polygon 
                                    points="50 0, 93 25, 93 75, 50 100, 7 75, 7 25" 
                                    fill="#2a1a0a" 
                                    stroke="#d97706" 
                                    strokeWidth="6"
                                />
                                {/* Inner Shadow Gradient effect (simulated with another poly) */}
                                <polygon 
                                    points="50 5, 89 27, 89 73, 50 95, 11 73, 11 27" 
                                    fill="none" 
                                    stroke="#000" 
                                    strokeOpacity="0.3" 
                                    strokeWidth="2"
                                />
                             </svg>

                             {/* The Bee Popping Out */}
                             <div className={`relative z-10 transition-transform duration-500 delay-100 ${showBottomBee ? 'scale-100 rotate-12' : 'scale-0 -rotate-45'}`}>
                                <div className="animate-float">
                                    <NounsBee className="w-40 h-auto drop-shadow-2xl" />
                                </div>
                                {/* Speech Bubble */}
                                <div className={`absolute -top-8 -right-4 bg-white border-2 border-black p-2 text-xs font-bold shadow-hard-sm whitespace-nowrap transition-all duration-300 delay-500 ${showBottomBee ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                                    ¡Bzz! ¡Vamos!
                                </div>
                             </div>
                         </div>
                    </div>
                 </div>
            </div>
        </div>
      </section>
    </div>
  );
};
