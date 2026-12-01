
import Header from "@/components/layout/Header";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Cotact";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main>
      <Header />

      <section className="hero" id="inicio">
        <div className="hero-content">
          <div className="hero-eyebrow">
            Consultoria · Marketing · Performance
          </div>

          <h1>
            O futuro da sua marca começa com{" "}
            <span>visão.</span>
          </h1>

          <p className="hero-description">
            Unimos estratégia, criatividade e performance
            para transformar boas ideias em negócios com
            direcção e crescimento.
          </p>

          <div className="hero-actions">
          <a href="#contactos" className="primary-button">
              Agendar reunião <ArrowRight size={18} strokeWidth={2} />
          </a>

          <a href="#servicos" className="secondary-link">
            Conhecer os serviços <ArrowUpRight size={17} strokeWidth={2} />
          </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Identidade visual BrandVision">
          <div className="orbit">
            <div className="orbit-core">
              <strong>BV</strong>
              <small>BRANDVISION</small>
            </div>

            <div className="orbit-label top">
              <Sparkles size={15} /> Estratégia com propósito 
            </div>

            <div className="orbit-label bottom">
              <Sparkles size={15} /> Crescimento com visão 
            </div>
          </div>
        </div>
      </section>

    <Services />
    <Process />
    <About />
    <FAQ />
    <Contact />
    <Footer />
    <FloatingContact />

    </main>
  );
}
