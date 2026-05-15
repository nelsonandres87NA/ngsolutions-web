import React from 'react';
import { CalendarClock, TrendingUp, Settings2, ArrowUpRight, Linkedin } from 'lucide-react';
import { useScrollReveal } from './hooks/useScrollReveal';
import './index.css';

function App() {
  const symbolImagePath = "/logo-full.png";

  // Hooks para animaciones al hacer scroll
  const [heroRef, heroVisible] = useScrollReveal();
  const [cap1Ref, cap1Visible] = useScrollReveal({ threshold: 0.2 });
  const [cap2Ref, cap2Visible] = useScrollReveal({ threshold: 0.2 });
  const [cap3Ref, cap3Visible] = useScrollReveal({ threshold: 0.2 });

  return (
    <div className="app-container">
      <div className="glow-bg" style={{ top: '10%', left: '50%' }}></div>
      <div className="glow-bg" style={{ bottom: '10%', right: '-10%' }}></div>

      {/* Header / Logo */}
      <header className="header">
        <div className="logo-horizontal">
          <img src="/symbol.png" alt="NGSolutions Icon" className="header-logo" />
        </div>
        <nav className="nav-links">
          <a href="#servicios" className="nav-link">Servicios</a>
          {/* <a href="#nosotros" className="nav-link">Nosotros</a> */}
          <a href="#contacto" className="nav-link">Contacto</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="main-content">
        <section 
          className={`hero reveal-hidden ${heroVisible ? 'reveal-visible' : ''}`} 
          ref={heroRef}
        >
          <div className="hero-text">
            <h1 className="hero-title">
              Soluciones Digitales y Automatización de Procesos que <span className="text-gradient">Impulsan tu Crecimiento</span>
            </h1>
            <p className="hero-subtitle">
              Transformamos la complejidad técnica en eficiencia operativa con herramientas de alto impacto diseñadas para tu negocio.
            </p>
            <a 
              href="https://wa.me/56958893057?text=Hola%2C%20estoy%20interesado%20en%20contactarte%20para%20impulsar%20mi%20negocio%20con%20NGSolutions." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cta-button border-neon"
              style={{ textDecoration: 'none' }}
            >
              Comienza tu transformación <ArrowUpRight className="cta-icon" size={20} />
            </a>
          </div>
          
          <div className="hero-graphic">
            <div className="symbol-container">
               <img 
                 src={symbolImagePath} 
                 alt="NG Symbol" 
                 className="neon-symbol" 
                 onError={(e) => {
                   e.target.style.display = 'none';
                 }}
               />
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <div id="servicios" className="capabilities-wrapper">
          <h2 className={`section-title text-neon reveal-hidden ${cap1Visible ? 'reveal-visible' : ''}`}>
            Nuestros Servicios
          </h2>
          <section className="capabilities">
            <div 
              className={`capability-card reveal-hidden delay-1 ${cap1Visible ? 'reveal-visible' : ''}`}
              ref={cap1Ref}
            >
              <div className="icon-wrapper">
                <CalendarClock className="icon-neon" size={48} />
              </div>
              <h3>Sistemas de Reserva Eficientes</h3>
              <p>Gestión inteligente de tiempos y disponibilidad para optimizar el flujo de atención al cliente sin fricciones.</p>
            </div>

            <div 
              className={`capability-card reveal-hidden delay-2 ${cap2Visible ? 'reveal-visible' : ''}`}
              ref={cap2Ref}
            >
              <div className="icon-wrapper">
                <TrendingUp className="icon-neon" size={48} />
              </div>
              <h3>Catálogos de Venta Optimizados</h3>
              <p>Escaparates digitales dinámicos que elevan la conversión y ofrecen una experiencia de usuario impecable.</p>
            </div>

            <div 
              className={`capability-card reveal-hidden delay-3 ${cap3Visible ? 'reveal-visible' : ''}`}
              ref={cap3Ref}
            >
              <div className="icon-wrapper">
                <Settings2 className="icon-neon" size={48} />
              </div>
              <h3>Automatización de Flujos de Trabajo</h3>
              <p>Conectamos y sincronizamos datos entre sistemas para reducir el trabajo manual y acelerar la toma de decisiones.</p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer" id="contacto">
        <div className="footer-content">
          <img src="/symbol.png" alt="NGSolutions Icon" style={{ height: '30px', opacity: 0.5 }} />
          <div className="social-links">
            <a 
              href="https://wa.me/56958893057?text=Hola%2C%20estoy%20interesado%20en%20contactarte%20para%20impulsar%20mi%20negocio%20con%20NGSolutions." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link"
              aria-label="Contactar por WhatsApp"
            >
              <WhatsAppIcon size={32} className="icon-neon" />
            </a>
            <a 
              href="https://www.linkedin.com/in/nelson-garc%C3%ADa-bercowsky-54492289/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link"
              aria-label="Perfil de LinkedIn"
            >
              <Linkedin size={32} className="icon-neon" />
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} NGSolutions. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none"
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
    <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
  </svg>
);

export default App;
