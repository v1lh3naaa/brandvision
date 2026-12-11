
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Target,
  TrendingUp,
  BriefcaseBusiness,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";

export default function ConsultoriaEstrategicaPage() {
  const benefits = [
    "Identificação de dificuldades e oportunidades.",
    "Melhoria da organização e gestão empresarial.",
    "Definição de estratégias e prioridades.",
    "Orientação para decisões mais conscientes.",
  ];

  return (
    <>
      <Header />

      <main className="consulting-page">
        <section className="consulting-hero">
          <div className="consulting-glow consulting-glow-one" />
          <div className="consulting-glow consulting-glow-two" />

          <div className="consulting-hero-container">
            <Link href="/#servicos" className="consulting-back">
              <ArrowLeft size={17} />
              Voltar aos serviços
            </Link>

            <div className="consulting-hero-grid">
              <div className="consulting-hero-content">
                <span className="consulting-eyebrow">
                  BRANDVISION · CONSULTORIA
                </span>

                <h1>
                  Consultoria Estratégica
                  <span> e Empresarial</span>
                </h1>

                <h2>
                  Transformamos desafios empresariais em oportunidades de
                  crescimento.
                </h2>

                <p>
                  Ajudamos empresas a compreender a sua realidade, identificar
                  dificuldades e desenvolver estratégias para melhorar a
                  organização, fortalecer a sua posição no mercado e alcançar
                  os seus objectivos.
                </p>

                <a href="#solicitar-consultoria" className="consulting-button">
                  Solicitar consultoria
                  <ArrowRight size={19} />
                </a>
              </div>

              <div className="consulting-hero-visual">
                <div className="consulting-orbit consulting-orbit-outer" />
                <div className="consulting-orbit consulting-orbit-middle" />
                <div className="consulting-orbit consulting-orbit-inner" />

                <div className="consulting-orbit-core">
                  <span>BV</span>
                  <small>BRANDVISION</small>
                </div>

                <div className="consulting-floating-card consulting-card-top">
                  <Target size={21} />
                  <span>Estratégia</span>
                </div>

                <div className="consulting-floating-card consulting-card-bottom">
                  <TrendingUp size={21} />
                  <span>Crescimento</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="consulting-about">
          <div className="consulting-about-container">
            <div className="consulting-about-content">
              <span className="consulting-section-label">
                CRESCIMENTO EMPRESARIAL
              </span>

              <h2>
                O seu negócio precisa de uma estratégia clara para crescer.
              </h2>

              <p>
                Cada empresa enfrenta desafios diferentes. Por isso, analisamos
                a realidade do seu negócio e desenvolvemos soluções ajustadas
                às suas necessidades, capacidades e objectivos.
              </p>

              <ul className="consulting-benefits">
                {benefits.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={21} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="consulting-about-visual">
              <div className="consulting-visual-decoration" />
              <div className="consulting-visual-content">
                <BriefcaseBusiness size={48} />
                <strong>Estratégia.</strong>
                <strong>Organização.</strong>
                <strong>Crescimento.</strong>
                <span>BrandVision — Veja mais longe.</span>
              </div>
            </div>
          </div>
        </section>


{/* PACOTES DE CONSULTORIA */}
<section id="pacotes-consultoria" className="consulting-packages">
  <div className="consulting-packages-container">
    <div className="consulting-packages-heading">
      <span className="consulting-section-label">
        AS NOSSAS SOLUÇÕES
      </span>

      <h2>Escolha o nível de acompanhamento ideal para a sua empresa.</h2>

      <p>
        Temos soluções ajustadas a diferentes necessidades empresariais,
        desde o diagnóstico inicial até ao acompanhamento estratégico contínuo.
      </p>
    </div>

    <div className="consulting-packages-grid">
      {/* BUSINESS CHECK */}
      <article className="consulting-package">
        <div className="consulting-package-top">
          <span className="consulting-package-category">
            DIAGNÓSTICO INICIAL
          </span>
          <h3>BUSINESS CHECK</h3>
          <p className="consulting-package-description">
            Conheça a realidade do seu negócio e identifique os principais
            pontos que precisam de atenção.
          </p>
        </div>

        <div className="consulting-package-price">
          <strong>75.000</strong>
          <span>Kz</span>
        </div>

        <p className="consulting-package-duration">
          Prazo: 3 a 5 dias úteis
        </p>

        <div className="consulting-package-divider" />

        <h4>O que está incluído:</h4>

        <ul>
          <li><CheckCircle2 size={18} /> Reunião de diagnóstico (60 minutos)</li>
          <li><CheckCircle2 size={18} /> Análise geral do negócio</li>
          <li><CheckCircle2 size={18} /> Identificação de problemas prioritários</li>
          <li><CheckCircle2 size={18} /> Análise SWOT simplificada</li>
          <li><CheckCircle2 size={18} /> Relatório de diagnóstico</li>
          <li><CheckCircle2 size={18} /> Recomendações iniciais</li>
        </ul>

        <Link href="/?servico=consultoria&pacote=BUSINESS_CHECK#contactos" className="consulting-package-button">
            Solicitar este pacote<ArrowRight size={18} />
        </Link>
      </article>

      {/* BUSINESS GROWTH */}
      <article className="consulting-package consulting-package-featured">
        <div className="consulting-package-badge">
          MAIS RECOMENDADO
        </div>

        <div className="consulting-package-top">
          <span className="consulting-package-category">
            PLANEAMENTO ESTRATÉGICO
          </span>
          <h3>BUSINESS GROWTH</h3>
          <p className="consulting-package-description">
            Desenvolva um plano estratégico para fortalecer a sua empresa
            e criar novas oportunidades de crescimento.
          </p>
        </div>

        <div className="consulting-package-price">
          <strong>200.000</strong>
          <span>Kz</span>
        </div>

        <p className="consulting-package-duration">
          Prazo: 7 a 12 dias úteis
        </p>

        <div className="consulting-package-divider" />

        <h4>Tudo do Business Check, mais:</h4>

        <ul>
          <li><CheckCircle2 size={18} /> Análise de mercado e concorrência</li>
          <li><CheckCircle2 size={18} /> Definição de objectivos empresariais</li>
          <li><CheckCircle2 size={18} /> Planeamento estratégico</li>
          <li><CheckCircle2 size={18} /> Orientação comercial e de vendas</li>
          <li><CheckCircle2 size={18} /> Plano de acção com prioridades e prazos</li>
          <li><CheckCircle2 size={18} /> Duas reuniões de orientação</li>
        </ul>

        <Link href="/?servico=consultoria&pacote=BUSINESS_GROWTH#contactos" className="consulting-package-button">
            Solicitar este pacote <ArrowRight size={18} />
        </Link>
      </article>

      {/* BUSINESS PARTNER */}
      <article className="consulting-package">
        <div className="consulting-package-top">
          <span className="consulting-package-category">
            ACOMPANHAMENTO CONTÍNUO
          </span>
          <h3>BUSINESS PARTNER</h3>
          <p className="consulting-package-description">
            Conte com orientação estratégica permanente para acompanhar
            a evolução e as decisões do seu negócio.
          </p>
        </div>

        <div className="consulting-package-price">
          <strong>300.000</strong>
          <span>Kz</span>
        </div>

        <p className="consulting-package-duration">
          Contratação mensal
        </p>

        <div className="consulting-package-divider" />

        <h4>O que está incluído:</h4>

        <ul>
          <li><CheckCircle2 size={18} /> Diagnóstico inicial</li>
          <li><CheckCircle2 size={18} /> Revisão do planeamento estratégico</li>
          <li><CheckCircle2 size={18} /> Acompanhamento do plano de acção</li>
          <li><CheckCircle2 size={18} /> Duas reuniões estratégicas mensais</li>
          <li><CheckCircle2 size={18} /> Avaliação de indicadores de desempenho</li>
          <li><CheckCircle2 size={18} /> Orientação para tomada de decisões</li>
          <li><CheckCircle2 size={18} /> Relatório mensal de evolução</li>
        </ul>

        <Link href="/?servico=consultoria&pacote=BUSINESS_PARTNER#contactos" className="consulting-package-button">
            Solicitar este pacote<ArrowRight size={18} />
        </Link>
      </article>
    </div>

    <p className="consulting-packages-note">
      Os valores apresentados correspondem aos serviços de consultoria.
      A contratação é formalizada após análise e confirmação da solicitação.
    </p>
  </div>
</section>


      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
