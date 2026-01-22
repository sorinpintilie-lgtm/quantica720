import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      // Scroll reveal animation
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePhoneClick = () => {
    window.location.href = 'tel:+40723271738';
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/40723271738', '_blank');
  };

  return (
    <div className="relative">
      <div className="grain-overlay"></div>
      
      {/* Floating WhatsApp Button */}
      <div className="floating-whatsapp">
        <button
          onClick={handleWhatsAppClick}
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-600 transition-colors duration-300"
          aria-label="WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.688 1.448h.004c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.48 3.488"/>
          </svg>
        </button>
      </div>

      {/* Promo Bar */}
      <div 
        className="fixed top-0 left-0 right-0 z-[100] bg-[#F2B94B] text-[#1F2933] border-b border-[#d4a036] flex items-center justify-center"
        style={{ 
          height: 'var(--promo-bar-height)', 
          paddingTop: 'env(safe-area-inset-top)'
        }}
      >
        {/* Desktop/Tablet View */}
        <div className="hidden md:flex items-center justify-center gap-2 text-sm">
          <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro •</span>
          <a 
            href="mailto:dan.trifan@sky.ro" 
            className="hover:text-[#2F80ED] transition-colors duration-200"
          >
            dan.trifan@sky.ro
          </a>
          <span>•</span>
          <a 
            href="tel:+40720088880" 
            className="hover:text-[#2F80ED] transition-colors duration-200"
          >
            +4 0720 088 880
          </a>
          <a
            href="#"
            className="ml-4 bg-[#2F80ED] text-white px-4 py-1.5 rounded-md text-sm hover:bg-[#1e69d4] transition-colors duration-200"
          >
            CTA
          </a>
        </div>

        {/* Mobile View */}
        <div className="flex md:hidden items-center justify-between w-full px-4 text-sm">
          <div className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
            <span>Concept demo</span>
          </div>
          <div className="flex-shrink-0 px-2">
            <span>Dezvoltat de sky.ro</span>
          </div>
          <div className="flex-1 flex justify-end">
            <a 
              href="tel:+40720088880" 
              className="hover:text-[#2F80ED] transition-colors duration-200"
            >
              +4 0720 088 880
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-soft py-1.5' : 'bg-transparent py-3'
        }`}
        style={{ 
          top: 'calc(var(--promo-bar-height) + env(safe-area-inset-top))'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-neutral-800">
              <span className="text-primary">QUANTICA</span>720°
            </div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Acasă</a>
              <a href="#services" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Servicii</a>
              <a href="#retreat" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Retreat</a>
              <a href="#drhealth" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Dr.Health720°</a>
              <a href="#shop" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Shop</a>
              <a href="#blog" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium">Blog</a>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="primary-gradient text-white px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity duration-200 text-sm font-medium premium-btn"
              >
                Programează-te
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-neutral-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-200 py-3">
            <div className="container mx-auto px-4 flex flex-col gap-3">
              <a href="#home" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Acasă</a>
              <a href="#services" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Servicii</a>
              <a href="#retreat" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Retreat</a>
              <a href="#drhealth" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Dr.Health720°</a>
              <a href="#shop" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Shop</a>
              <a href="#blog" className="text-neutral-600 hover:text-primary transition-colors duration-200 text-sm font-medium py-1.5">Blog</a>
              <button 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  setMobileMenuOpen(false);
                }}
                className="primary-gradient text-white px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity duration-200 text-sm font-medium"
              >
                Programează-te
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 radial-gradient-bg orbital-bg">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal">
              <span className="premium-badge mb-3 inline-block">MEDICINĂ INTEGRATIVĂ</span>
              <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-neutral-900 mb-4 text-shadow">
                QUANTICA720° – Clinica de medicină integrativă, București
              </h1>
              <div className="flex flex-wrap gap-3 mb-8">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="primary-gradient text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium premium-btn"
                >
                  Programează o evaluare
                </button>
                <button 
                  onClick={handlePhoneClick}
                  className="bg-white text-primary border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium premium-btn"
                >
                  Sună acum
                </button>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-neutral-500">
                <span className="premium-card px-3 py-1.5">Echipă multidisciplinară</span>
                <span className="premium-card px-3 py-1.5">Abordare integrată</span>
                <span className="premium-card px-3 py-1.5">Protocol individual</span>
                <span className="premium-card px-3 py-1.5">Prevenție & recuperare</span>
              </div>
            </div>
            <div className="scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="premium-image-frame">
                <img 
                  src="/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg" 
                  alt="Pacient la consultație medicală" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* What is Integrative Medicine Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 scroll-reveal">
            <span className="eyebrow">Ce este medicina integrativă</span>
            <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
              Medicină integrativă, <span className="heading-highlight">fără confuzie</span>
            </h2>
            <p className="text-neutral-600 text-sm mb-8 max-w-2xl mx-auto">
              Combinăm medicina convențională cu terapii complementare utilizate responsabil, în funcție de caz. 
              Ne interesează omul întreg: simptome, cauze posibile, stil de viață și obiective.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="premium-card p-5 scroll-reveal">
              <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center text-white text-lg font-bold mb-3">
                1
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Personalizare reală</h3>
              <p className="text-neutral-600 text-sm">"Plan adaptat ție, nu pachete standard."</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center text-white text-lg font-bold mb-3">
                2
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Colaborare între specialități</h3>
              <p className="text-neutral-600 text-sm">"Mai multe perspective, o singură direcție."</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center text-white text-lg font-bold mb-3">
                3
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Prevenție + monitorizare</h3>
              <p className="text-neutral-600 text-sm">"Pași mici, urmăriți în timp."</p>
            </div>
          </div>
          <div className="text-center mt-10">
            <a 
              href="#services" 
              className="premium-link text-primary text-sm font-medium"
            >
              <span>Cum lucrăm</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 radial-gradient-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 scroll-reveal">
            <span className="eyebrow">Servicii și terapii</span>
            <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
              Ce oferim
            </h2>
            <p className="text-neutral-600 text-sm">
              Alegi ce are sens pentru tine, după evaluare.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="premium-card p-5 scroll-reveal">
              <div className="premium-image-frame mb-4 h-24">
                <img src="/dental-tools-medical-equipment-2026-01-07-01-00-49-utc.jpg" alt="Electroterapie & ultrasunete" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Electroterapie & ultrasunete (ITO)</h3>
              <p className="text-neutral-600 text-sm mb-3">Suport pentru recuperare și confort.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="premium-image-frame mb-4 h-24">
                <img src="/detail-of-a-dental-tools-attached-to-a-dental-chai-2026-01-09-11-06-26-utc.jpg" alt="Acupunctură" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Acupunctură</h3>
              <p className="text-neutral-600 text-sm mb-3">Protocol personalizat, în funcție de indicație.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="premium-image-frame mb-4 h-24">
                <img src="/woman-s-lips-and-teeth-smile-close-up-2026-01-06-10-56-09-utc.jpg" alt="Dermato-estetică" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Dermato-estetică / revitalizare</h3>
              <p className="text-neutral-600 text-sm mb-3">Îngrijire pentru piele, cu abordare medicală.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '300ms' }}>
              <div className="premium-image-frame mb-4 h-24">
                <img src="/with-the-help-of-high-tech-equipment-and-expert-sk-2026-01-05-04-52-49-utc.jpg" alt="Masaj ayurvedic" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Masaj ayurvedic</h3>
              <p className="text-neutral-600 text-sm mb-3">Relaxare profundă și echilibru.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '400ms' }}>
              <div className="premium-image-frame mb-4 h-24">
                <img src="/in-a-modern-medical-center-dentistry-checks-the-r-2026-01-05-05-35-48-utc.jpg" alt="Perfuzie / injectare" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Perfuzie / injectare</h3>
              <p className="text-neutral-600 text-sm mb-3">Opțiuni de suport, cu monitorizare.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '500ms' }}>
              <div className="premium-image-frame mb-4 h-24">
                <img src="/team-of-young-dentists-with-dental-instruments-in-2026-01-08-21-48-27-utc.jpg" alt="Terapie cu hidrogen" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Terapie cu hidrogen</h3>
              <p className="text-neutral-600 text-sm mb-3">Disponibilă în cadrul protocoalelor clinicii, după evaluare.</p>
              <a href="#" className="premium-link text-primary text-sm font-medium">
                <span>Vezi mai mult</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
          <div className="text-center mt-10">
            <a 
              href="#services" 
              className="premium-link text-primary text-sm font-medium"
            >
              <span>Vezi toate serviciile</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Dr.Health720 Section */}
      <section id="drhealth" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="scroll-reveal">
              <span className="eyebrow">Program integrat</span>
              <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
                Dr.Health720°
              </h2>
              <p className="text-neutral-600 text-sm mb-8">
                Un parcurs integrativ ghidat: evaluare, priorități, plan în pași și monitorizare. 
                Pentru cei care vor structură, nu încercări la întâmplare.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 primary-gradient rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1">Evaluare inițială + obiective</h3>
                    <p className="text-neutral-600 text-sm">Consultare completă cu identificarea problemelor și stabilirea obiectivelor.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 primary-gradient rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1">Recomandări pe etape</h3>
                    <p className="text-neutral-600 text-sm">Plan detaliat cu recomandări pentru fiecare etapă a tratamentului.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 primary-gradient rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1">Ajustări pe parcurs</h3>
                    <p className="text-neutral-600 text-sm">Modificări ale planului în funcție de evoluția și feedbackul tău.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 primary-gradient rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1">Urmărire și feedback</h3>
                    <p className="text-neutral-600 text-sm">Monitorizare continuă și feedback regular pentru optimizarea rezultatelor.</p>
                  </div>
                </div>
              </div>
              <div className="mt-10">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="primary-gradient text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium premium-btn"
                >
                  Află cum începe
                </button>
              </div>
            </div>
            <div className="scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="premium-image-frame">
                <img 
                  src="/close-up-of-young-woman-s-mouth-2026-01-11-09-42-06-utc.jpg" 
                  alt="Dr.Health720 program" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Retreat Section */}
      <section id="retreat" className="py-16 md:py-24 radial-gradient-bg">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="scroll-reveal">
              <div className="premium-image-frame">
                <img 
                  src="/exuding-radiance-captivating-close-up-of-a-woman-2026-01-06-11-00-32-utc.jpg" 
                  alt="Retreat Quantica720" 
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <span className="eyebrow">Experiențe premium</span>
              <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
                Retreat
              </h2>
              <p className="text-neutral-600 text-sm mb-8">
                Programe pentru reset, recuperare și educație de stil de viață – într-un cadru organizat, cu ghidaj.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 primary-gradient rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    ✔
                  </div>
                  <p className="text-neutral-600 text-sm">Accommodație premium în locații selecționate</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 primary-gradient rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    ✔
                  </div>
                  <p className="text-neutral-600 text-sm">Programuri personalizate pentru fiecare participant</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 primary-gradient rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    ✔
                  </div>
                  <p className="text-neutral-600 text-sm">Activități de relaxare și recuperare fizică</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 primary-gradient rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    ✔
                  </div>
                  <p className="text-neutral-600 text-sm">Cursuri de educație pentru stil de viață sănătos</p>
                </div>
              </div>
              <button 
                className="primary-gradient text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium premium-btn"
              >
                Vezi următoarele retreat-uri
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 scroll-reveal">
            <span className="eyebrow">Echipa noastră</span>
            <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
              Echipa Quantica720°
            </h2>
            <p className="text-neutral-600 text-sm">
              Specialiști din mai multe domenii, cu aceeași regulă: evaluare serioasă și recomandări responsabile.
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="premium-card p-5 scroll-reveal">
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Medic coordonator</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Medicină de familie / recuperare</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Medicină internă</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '300ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Pediatrie</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '400ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Endocrinologie</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '500ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Dermatologie</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '600ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Nutriție</p>
            </div>
            <div className="premium-card p-5 scroll-reveal" style={{ transitionDelay: '700ms' }}>
              <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3"></div>
              <h3 className="text-base font-bold text-neutral-900 mb-1 text-center">Dr. Nume Prenume</h3>
              <p className="text-neutral-600 text-xs text-center">Psihoterapie</p>
            </div>
          </div>
          <div className="text-center mt-10">
            <a 
              href="#" 
              className="premium-link text-primary text-sm font-medium"
            >
              <span>Vezi toată echipa</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 radial-gradient-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 scroll-reveal">
            <span className="eyebrow">Experiențe reale</span>
            <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
              Ce spun pacienții
            </h2>
            <p className="text-neutral-600 text-sm">
              Experiențe reale, în cuvinte simple.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="premium-testimonial p-5 scroll-reveal">
              <div className="flex items-center gap-1 mb-3 text-yellow-500">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <p className="text-neutral-600 text-sm mb-3">
                "Experiență fantastică! Echipa este foarte profesională și îmi a dat un plan personalizat pentru sănătatea mea."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-neutral-300 rounded-full"></div>
                <div>
                  <p className="font-medium text-neutral-900 text-xs">Maria Popescu</p>
                  <p className="text-neutral-500 text-xs">București</p>
                </div>
              </div>
            </div>
            <div className="premium-testimonial p-5 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center gap-1 mb-3 text-yellow-500">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <p className="text-neutral-600 text-sm mb-3">
                "Recomand cu căldură! Așa ar trebui să fie medicina integrativă – personalizată și eficientă."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-neutral-300 rounded-full"></div>
                <div>
                  <p className="font-medium text-neutral-900 text-xs">Ion Ionescu</p>
                  <p className="text-neutral-500 text-xs">București</p>
                </div>
              </div>
            </div>
            <div className="premium-testimonial p-5 scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="flex items-center gap-1 mb-3 text-yellow-500">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <p className="text-neutral-600 text-sm mb-3">
                "Tratamente excelente, personalizate și cu rezultate vizibile. Echipa este extrem de amabilă și profesională."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-neutral-300 rounded-full"></div>
                <div>
                  <p className="font-medium text-neutral-900 text-xs">Ana Georgescu</p>
                  <p className="text-neutral-500 text-xs">București</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <a 
              href="#" 
              className="premium-link text-primary text-sm font-medium"
            >
              <span>Vezi mai multe</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Blog Section */}
      <section id="blog" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 scroll-reveal">
            <span className="eyebrow">Noutăți și ghiduri</span>
            <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
              Ghiduri și noutăți
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="premium-card rounded-2xl overflow-hidden border border-neutral-200 scroll-reveal">
              <div className="premium-image-frame h-28">
                <img src="/Beautiful-Smile-And-Perfect-Teeth-In-Dental-Clinic-4K-2025-12-17-21-47-45-Utc.mp4" alt="Cum alegeți un plan de sănătate personalizat" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                  <span>Ghid</span>
                  <span className="text-neutral-300">·</span>
                  <span>15 Ianuarie 2024</span>
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-2">Cum alegeți un plan de sănătate personalizat</h3>
                <a href="#" className="premium-link text-primary text-xs font-medium">
                  <span>Citește</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="premium-card rounded-2xl overflow-hidden border border-neutral-200 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="premium-image-frame h-28">
                <img src="/Closeup-Woman-Flossing-Perfect-White-Teeth-With-Fl-4K-2025-12-17-23-18-55-Utc.mp4" alt="Medicină integrativă – mituri și realitate" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                  <span>Articol</span>
                  <span className="text-neutral-300">·</span>
                  <span>10 Ianuarie 2024</span>
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-2">Medicină integrativă – mituri și realitate</h3>
                <a href="#" className="premium-link text-primary text-xs font-medium">
                  <span>Citește</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="premium-card rounded-2xl overflow-hidden border border-neutral-200 scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="premium-image-frame h-28">
                <img src="/Dental-Care-Extreme-Close-Up-Macro-Video-Dentist-T-4K-2025-12-17-23-26-33-Utc.mp4" alt="Cum să alegi terapia corectă pentru tine" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                  <span>Ghid</span>
                  <span className="text-neutral-300">·</span>
                  <span>5 Ianuarie 2024</span>
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-2">Cum să alegi terapia corectă pentru tine</h3>
                <a href="#" className="premium-link text-primary text-xs font-medium">
                  <span>Citește</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <a 
              href="#" 
              className="premium-link text-primary text-sm font-medium"
            >
              <span>Vezi blogul</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 radial-gradient-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 scroll-reveal">
              <span className="eyebrow">Contact rapid</span>
              <h2 className="text-[clamp(1.25rem,3vw,2rem)] font-bold text-neutral-900 mb-4">
                Contact rapid
              </h2>
              <p className="text-neutral-600 text-sm">
                Spune-ne ce te preocupă și revenim cu o programare potrivită.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6 scroll-reveal">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1 text-sm">Sună</h3>
                    <p className="text-neutral-600 text-xs">+40 723 27 17 38</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1 text-sm">Email</h3>
                    <p className="text-neutral-600 text-xs">info@quantica720.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1 text-sm">Adresă</h3>
                    <p className="text-neutral-600 text-xs">Str. Dr. Iacob Felix 49, Sector 1, București</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-1 text-sm">Program</h3>
                    <p className="text-neutral-600 text-xs">L–V 09:00–20:00</p>
                  </div>
                </div>
              </div>
              <div className="scroll-reveal" style={{ transitionDelay: '200ms' }}>
                <form className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Nume" 
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      placeholder="Telefon" 
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Mesaj (opțional)" 
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-[#21B2A9] text-white py-2 rounded-lg hover:bg-[#1d9e94] transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium"
                  >
                    Trimite
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div>
              <h3 className="text-xl font-bold mb-3">
                <span className="text-[#21B2A9]">QUANTICA</span>720°
              </h3>
              <p className="text-neutral-400 text-xs mb-3">
                Clinica de medicină integrativă în București, oferind servicii personalizate pentru sănătatea ta.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm">Links</h4>
              <ul className="space-y-1.5">
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">Echipa</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">Politici</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">Termeni</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm">Parteneri</h4>
              <ul className="space-y-1.5">
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">ANPC</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#21B2A9] transition-colors duration-200 text-xs">Netopia</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm">Urmărește-ne</h4>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-[#21B2A9] transition-colors duration-200">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-[#21B2A9] transition-colors duration-200">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-6 text-center text-neutral-500 text-xs">
            <p>&copy; 2026 Quantica720°. Toate drepturile rezervate.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 md:hidden z-40">
        <div className="flex">
          <button 
            onClick={handlePhoneClick}
            className="flex-1 py-2 flex items-center justify-center gap-1 text-primary font-medium text-xs"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"/>
            </svg>
            <span>Sună</span>
          </button>
          <button 
            onClick={handleWhatsAppClick}
            className="flex-1 py-2 flex items-center justify-center gap-1 text-white bg-green-500 font-medium text-xs"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.688 1.448h.004c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.48 3.488"/>
            </svg>
            <span>WhatsApp</span>
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-1 py-2 flex items-center justify-center gap-1 text-white bg-[#21B2A9] font-medium text-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Programare</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
