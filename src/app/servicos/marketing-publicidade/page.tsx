import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import {
  Palette,
  Megaphone,
  Target,
  Camera,
  PenTool,
  FileImage,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const areas = [
  {
    icon: Palette,
    title: "Identidade Visual e Branding",
    description:
      "Construímos identidades visuais que representam a personalidade, os valores e o posicionamento da sua marca.",
    services: [
      "Criação de logótipos",
      "Desenvolvimento de identidade visual",
      "Manual de identidade da marca",
      "Rebranding e modernização de marcas",
    ],
  },
  {
    icon: PenTool,
    title: "Design Gráfico e Comunicação",
    description:
      "Criamos materiais gráficos profissionais para fortalecer a comunicação e a presença da sua empresa.",
    services: [
      "Design de flyers e cartazes",
      "Cartões de visita e papelaria institucional",
      "Banners e materiais publicitários",
      "Apresentações institucionais",
    ],
  },
  {
    icon: Target,
    title: "Estratégia de Marketing",
    description:
      "Desenvolvemos estratégias para posicionar a sua empresa, comunicar melhor e conquistar o mercado.",
    services: [
      "Planeamento de marketing",
      "Estratégia de posicionamento",
      "Planeamento de comunicação",
      "Campanhas promocionais",
    ],
  },
  {
    icon: Camera,
    title: "Produção de Conteúdos",
    description:
      "Produzimos conteúdos visuais e institucionais para comunicar o valor da sua marca.",
    services: [
      "Fotografia institucional",
      "Vídeos promocionais",
      "Vídeos institucionais",
      "Criação de conteúdos visuais",
    ],
  },
];

const individualServices = [
  {
    icon: Palette,
    title: "Criação de logótipo",
    description:
      "Desenvolvimento de uma identidade gráfica que represente a essência da sua empresa.",
  },
  {
    icon: FileImage,
    title: "Design de materiais publicitários",
    description:
      "Criação de flyers, cartazes, banners, brochuras e outros materiais de divulgação.",
  },
  {
    icon: Megaphone,
    title: "Campanhas de marketing",
    description:
      "Planeamento criativo de campanhas para promover produtos, serviços e marcas.",
  },
  {
    icon: Lightbulb,
    title: "Consultoria de marketing",
    description:
      "Orientação estratégica para melhorar a comunicação e o posicionamento da sua empresa.",
  },
  {
    icon: Camera,
    title: "Produção de conteúdos visuais",
    description:
      "Desenvolvimento de fotografias e vídeos para comunicação institucional e promocional.",
  },
  {
    icon: PenTool,
    title: "Manual de identidade visual",
    description:
      "Definição das regras de utilização dos elementos visuais da sua marca.",
  },
];

const process = [
  {
    number: "01",
    title: "Briefing",
    description:
      "Conhecemos a empresa, a marca, os objectivos e as necessidades do cliente.",
  },
  {
    number: "02",
    title: "Planeamento",
    description:
      "Definimos a abordagem criativa e a estratégia mais adequada ao projecto.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Criamos os materiais e desenvolvemos as soluções aprovadas.",
  },
  {
    number: "04",
    title: "Entrega",
    description:
      "Apresentamos os resultados finais e entregamos os materiais acordados.",
  },
];

export default function MarketingPublicidadePage() {
  return (
    <>
      <Header />

      <main className="marketing-page">
        <section className="marketing-hero">
          <div className="marketing-container">
            <span className="marketing-eyebrow">
              BRANDVISION · MARKETING & ESTRATÉGIA
            </span>

            <h1>
              Marketing e
              <span> Publicidade</span>
            </h1>

            <p className="marketing-subtitle">
              Construímos marcas, criamos conexões e fortalecemos a sua
              presença no mercado.
            </p>

            <p className="marketing-description">
              Desenvolvemos soluções criativas e estratégicas para ajudar
              empresas a comunicar melhor, valorizar a sua identidade e
              destacar-se num mercado cada vez mais competitivo.
            </p>

            <div className="marketing-hero-actions">
              <Link
                href="/?servico=marketing#contactos"
                className="marketing-button"
              >
                Solicitar uma proposta
                <ArrowRight size={18} />
              </Link>

              <a
                href="#areas-marketing"
                className="marketing-secondary-button"
              >
                Explorar serviços
              </a>
            </div>
          </div>
        </section>

        <section className="marketing-intro marketing-container">
          <div className="marketing-intro-icon">
            <Sparkles size={32} />
          </div>

          <div>
            <span className="marketing-section-label">A NOSSA ABORDAGEM</span>
            <h2>Damos vida às ideias e valor à sua marca.</h2>
            <p>
              Acreditamos que uma marca forte começa com uma estratégia clara e
              uma comunicação consistente. Combinamos criatividade, design e
              pensamento estratégico para desenvolver soluções alinhadas com
              os objectivos de cada negócio.
            </p>
          </div>
        </section>

        <section id="areas-marketing" className="marketing-areas">
          <div className="marketing-container">
            <div className="marketing-section-heading">
              <span className="marketing-section-label">O QUE FAZEMOS</span>
              <h2>Soluções completas para fortalecer a sua marca</h2>
              <p>
                Actuamos em diferentes áreas da comunicação e do marketing,
                desenvolvendo soluções ajustadas às necessidades da sua
                empresa.
              </p>
            </div>

            <div className="marketing-area-grid">
              {areas.map((area) => {
                const Icon = area.icon;

                return (
                  <article className="marketing-area-card" key={area.title}>
                    <div className="marketing-card-icon">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                    <ul>
                      {area.services.map((service) => (
                        <li key={service}>
                          <CheckCircle2 size={16} />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="marketing-individual marketing-container">
          <div className="marketing-section-heading">
            <span className="marketing-section-label">
              SERVIÇOS INDIVIDUAIS
            </span>
            <h2>Encontre a solução certa para a sua necessidade</h2>
            <p>
              Pode solicitar um serviço específico sem necessidade de contratar
              um conjunto de serviços.
            </p>
          </div>

          <div className="marketing-individual-grid">
            {individualServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="marketing-individual-card"
                  key={service.title}
                >
                  <div className="marketing-card-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link
                    href={`/?servico=marketing&item=${encodeURIComponent(service.title)}#contactos`}
                    className="marketing-text-link"
                  >
                    Solicitar serviço
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className="marketing-process">
          <div className="marketing-container">
            <div className="marketing-section-heading">
              <span className="marketing-section-label">COMO TRABALHAMOS</span>
              <h2>Da ideia à execução, com estratégia em cada etapa.</h2>
              <p>
                Seguimos um processo organizado para garantir clareza,
                qualidade e alinhamento com os objectivos do projecto.
              </p>
            </div>

            <div className="marketing-process-grid">
              {process.map((step) => (
                <article className="marketing-process-card" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/*
          FUTURA SECÇÃO DE PACOTES COMERCIAIS
          Reservada para STARTER, BUSINESS e PREMIUM.
          Será acrescentada quando os preços e as condições forem aprovados.
        */}

        <section className="marketing-final-cta">
          <div className="marketing-container">
            <span className="marketing-section-label">
              VAMOS CRIAR ALGO EXCEPCIONAL?
            </span>
            <h2>
              A sua marca merece ser vista, reconhecida e valorizada.
            </h2>
            <p>
              Conte-nos o que pretende desenvolver. A nossa equipa irá
              compreender as suas necessidades e preparar uma proposta adequada
              ao seu projecto.
            </p>
            <Link
              href="/?servico=marketing#contactos"
              className="marketing-button"
            >
              Solicitar uma proposta
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
