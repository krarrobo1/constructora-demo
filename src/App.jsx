import React, { useState, useEffect } from 'react';
import { Building2, Phone, Mail, MapPin, ChevronRight, HardHat, ShieldCheck, Ruler } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Efecto para cambiar el estilo de la barra de navegación al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen smooth-scroll">
      <style dangerouslySetInnerHTML={{__html: `
        html { scroll-behavior: smooth; }
      `}} />

      {/* Navegación */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <Building2 className={`h-8 w-8 mr-2 ${isScrolled ? 'text-slate-800' : 'text-white'}`} />
              <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
                Apex<span className="font-light">Constructora</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className={`font-medium hover:text-slate-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Inicio</button>
              <button onClick={() => scrollToSection('quienes-somos')} className={`font-medium hover:text-slate-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Quiénes Somos</button>
              <button onClick={() => scrollToSection('contacto')} className={`font-medium hover:text-slate-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Contacto</button>
            </div>
            {/* Mobile menu button could go here, keeping it simple for now */}
          </div>
        </div>
      </nav>

      {/* Sección: Inicio */}
      <section id="inicio" className="relative h-screen flex items-center justify-center">
        {/* Imagen de fondo con overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.stockcake.com/public/4/0/a/40ab7391-88bd-41ee-8119-85374f52dc7a_large/construction-site-activity-stockcake.jpg" 
            alt="Construcción de edificio" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Construimos el futuro con <span className="text-slate-300">solidez y precisión</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Desarrollamos proyectos de infraestructura, comerciales y residenciales con los más altos estándares de calidad y compromiso profesional.
          </p>
          <button 
            onClick={() => scrollToSection('contacto')}
            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 px-8 rounded-sm transition duration-300 flex items-center mx-auto"
          >
            Hablemos de su proyecto
            <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Sección: Quiénes Somos */}
      <section id="quienes-somos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Quiénes Somos</h2>
            <div className="w-20 h-1 bg-slate-800 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000" 
                alt="Planos arquitectónicos y construcción" 
                className="rounded-sm shadow-xl object-cover h-[400px] w-full grayscale-[20%]"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-800 mb-6">Más de 20 años transformando ideas en realidades tangibles.</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                En Apex Constructora somos un equipo multidisciplinario de ingenieros, arquitectos y profesionales de la construcción dedicados a entregar excelencia en cada obra. Nos caracterizamos por nuestra seriedad, cumplimiento de plazos y estricto control de calidad.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Nuestra filosofía se basa en la transparencia y la optimización de recursos, garantizando que cada inversión de nuestros clientes esté protegida y rinda los mejores frutos. Entendemos que no solo construimos estructuras, sino los cimientos de los negocios y hogares del mañana.
              </p>
            </div>
          </div>

          {/* Valores / Pilares */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-slate-50 p-8 border border-slate-100 rounded-sm">
              <HardHat className="h-10 w-10 text-slate-700 mb-4" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Experiencia</h4>
              <p className="text-slate-600">Un equipo con amplia trayectoria en el sector público y privado, preparado para resolver cualquier desafío técnico.</p>
            </div>
            <div className="bg-slate-50 p-8 border border-slate-100 rounded-sm">
              <ShieldCheck className="h-10 w-10 text-slate-700 mb-4" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Compromiso</h4>
              <p className="text-slate-600">Trabajamos bajo estrictas normas de seguridad y calidad, garantizando la integridad de la obra y de nuestro personal.</p>
            </div>
            <div className="bg-slate-50 p-8 border border-slate-100 rounded-sm">
              <Ruler className="h-10 w-10 text-slate-700 mb-4" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Precisión</h4>
              <p className="text-slate-600">Planificación detallada y ejecución milimétrica. Cumplimos con los cronogramas y presupuestos establecidos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Contacto */}
      <section id="contacto" className="py-24 bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Contacto</h2>
            <div className="w-20 h-1 bg-slate-500 mx-auto"></div>
            <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
              Estamos listos para cotizar su obra y asesorarle técnica y financieramente. Déjenos sus datos y nuestro equipo comercial se comunicará a la brevedad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 bg-slate-800 rounded-sm shadow-2xl overflow-hidden border border-slate-700">
            {/* Información de contacto */}
            <div className="p-10 bg-slate-800">
              <h3 className="text-2xl font-semibold text-white mb-8">Información Directa</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-slate-400 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Dirección Principal</h4>
                    <p className="text-slate-400 mt-1">Av. Financiera 1024, Edificio Corporativo Piso 8.<br/>Ciudad de Negocios, C.P. 10000</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-slate-400 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Teléfonos</h4>
                    <p className="text-slate-400 mt-1">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-slate-400 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Correo Electrónico</h4>
                    <p className="text-slate-400 mt-1">proyectos@apexconstructora.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario de contacto */}
            <div className="p-10 bg-slate-900 border-l border-slate-700">
              <form className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-slate-400 mb-2">Nombre Completo / Empresa</label>
                  <input 
                    type="text" 
                    id="nombre" 
                    className="w-full bg-slate-800 border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Correo Electrónico</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-slate-800 border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
                    placeholder="ejemplo@correo.com"
                  />
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-slate-400 mb-2">Detalles del Proyecto</label>
                  <textarea 
                    id="mensaje" 
                    rows={4} 
                    className="w-full bg-slate-800 border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors resize-none"
                    placeholder="Describa brevemente lo que necesita..."
                  ></textarea>
                </div>
                <button 
                  type="button" 
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-4 rounded-sm transition duration-300"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-8 border-t border-slate-800 text-center">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Apex Constructora. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}