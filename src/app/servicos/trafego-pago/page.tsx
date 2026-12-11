
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";

const packages = [
  {
    name: "ESSENCIAL",
    price: "75.000",
    description: "Ideal para pequenos negócios que pretendem aumentar a sua visibilidade.",
    features: [
      "2 a 3 campanhas publicitárias",
      "Facebook e Instagram",
      "Definição do público-alvo",
      "2 textos publicitários",
      "Monitorização semanal",
      "2 artes estáticas",
      "Relatório mensal",
    ],
  },
  {
    name: "CRESCIMENTO",
    price: "150.000",
    description: "Para empresas que procuram gerar contactos e oportunidades de venda.",
    recommended: true,
    features: [
      "Até 4 campanhas",
      "Facebook e Instagram",
      "Segmentação avançada",
      "4 textos publicitários",
      "Testes de anúncios",
      "4 artes estáticas",
      "Otimização duas vezes por semana",
      "Relatório quinzenal",
    ],
  },
  {
    name: "PERFORMANCE",
    price: "300.000",
    description: "Para negócios que pretendem expandir a aquisição de clientes e otimizar resultados.",
    features: [
      "Até 5 campanhas",
      "Facebook, Instagram e Google",
      "Planeamento estratégico",
      "6 textos publicitários",
      "6 artes estáticas",
      "Remarketing",
      "Otimização contínua",
      "Relatórios semanais",
      "Consultoria mensal",
    ],
  },
];

const additionalServices = [
  ["Campanha avulsa", "35.000"],
  ["Arte adicional", "10.000"],
  ["Texto publicitário adicional", "7.500"],
  ["Configuração de conta publicitária", "25.000"],
  ["Auditoria de campanhas", "30.000"],
  ["Consultoria", "35.000"],
  ["Configuração de Google Ads", "40.000"],
];

const conditions = [
  "Os pagamentos são efectuados antecipadamente.",
  "Cada pacote tem duração de 30 dias, com possibilidade de renovação.",
  "O orçamento destinado aos anúncios é pago separadamente pelo cliente.",
  "O cliente deverá fornecer os materiais necessários à execução das campanhas.",
  "Os serviços não incluídos nos pacotes serão cobrados separadamente.",
  "A BrandVision não garante um volume específico de vendas ou resultados.",
];

export default function TrafegoPagoPage() {
  return (
    <>
      <Header />

      <main className="traffic-page">
        <section className="traffic-hero">
          <div className="traffic-container">
            <span className="traffic-eyebrow">
              BRANDVISION · MARKETING & ESTRATÉGIA
            </span>
            <h1>Gestão de Tráfego Pago</h1>
            <p className="traffic-subtitle">
              Colocamos a sua marca diante das pessoas certas.
            </p>
            <p className="traffic-description">
              Desenvolvemos e gerimos campanhas de publicidade digital para
              aumentar a visibilidade da sua empresa, atrair potenciais clientes
              e impulsionar oportunidades de venda.
            </p>
            <a href="#pacotes-trafego" className="traffic-button">
              Conhecer os pacotes
            </a>
          </div>
        </section>

        <section className="traffic-services traffic-container">
          <div className="traffic-section-heading">
            <span>O QUE FAZEMOS</span>
            <h2>Publicidade digital com estratégia e propósito</h2>
            <p>
              Planeamos, executamos e acompanhamos campanhas para ajudar a sua
              empresa a alcançar o público certo.
            </p>
          </div>

          <div className="traffic-service-grid">
            {[
              "Gestão de anúncios no Facebook, Instagram e Google",
              "Criação e configuração de campanhas",
              "Segmentação de públicos-alvo",
              "Elaboração de textos publicitários",
              "Monitorização e optimização de campanhas",
              "Análise de resultados e relatórios",
            ].map((item) => (
              <div className="traffic-service-item" key={item}>
                <span className="traffic-check">✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pacotes-trafego" className="traffic-packages">
          <div className="traffic-container">
            <div className="traffic-section-heading">
              <span>PLANOS DE SERVIÇO</span>
              <h2>Escolha o pacote ideal para o seu negócio</h2>
              <p>
                Soluções ajustadas a diferentes objectivos e fases de
                crescimento empresarial.
              </p>
            </div>

            <div className="traffic-package-grid">
              {packages.map((pkg) => (
                <article
                  className={`traffic-package-card ${
                    pkg.recommended ? "recommended" : ""
                  }`}
                  key={pkg.name}
                >
                  {pkg.recommended && (
                    <span className="traffic-recommended">
                      MAIS RECOMENDADO
                    </span>
                  )}

                  <h3>{pkg.name}</h3>
                  <p className="traffic-package-description">
                    {pkg.description}
                  </p>

                  <div className="traffic-price">
                    <strong>{pkg.price}</strong>
                    <span>Kz / mês</span>
                  </div>

                  <div className="traffic-package-divider" />

                  <ul>
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <span>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/?servico=trafego&pacote=${pkg.name}#contactos`}
                    className="traffic-package-button"
                  >
                    Solicitar este pacote
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="traffic-additional traffic-container">
          <div className="traffic-section-heading">
            <span>SERVIÇOS COMPLEMENTARES</span>
            <h2>Precisa de um serviço específico?</h2>
            <p>
              Também disponibilizamos serviços avulsos para necessidades
              pontuais da sua empresa.
            </p>
          </div>

          <div className="traffic-additional-grid">
            {additionalServices.map(([name, price]) => (
              <div className="traffic-additional-card" key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>Serviço independente</p>
                </div>
                <strong>{price} Kz</strong>
              </div>
            ))}
          </div>

          <Link
            href="/?servico=trafego#contactos"
            className="traffic-button traffic-additional-button"
          >
            Solicitar serviço complementar
          </Link>
        </section>

        <section className="traffic-conditions">
          <div className="traffic-container">
            <div className="traffic-section-heading">
              <span>INFORMAÇÕES IMPORTANTES</span>
              <h2>Condições de prestação do serviço</h2>
            </div>

            <ul className="traffic-conditions-list">
              {conditions.map((condition) => (
                <li key={condition}>
                  <span>✓</span>
                  {condition}
                </li>
              ))}
            </ul>

            <p className="traffic-exclusions">
              Os pacotes não incluem gestão de redes sociais, produção de
              vídeos, fotografia ou criação de landing pages. Estes serviços
              poderão ser contratados separadamente.
            </p>
          </div>
        </section>

        <section className="traffic-final-cta">
          <div className="traffic-container">
            <h2>Vamos fazer a sua marca chegar mais longe?</h2>
            <p>
              Fale connosco e descubra como a publicidade digital pode
              contribuir para o crescimento do seu negócio.
            </p>
            <Link
              href="/?servico=trafego#contactos"
              className="traffic-button"
            >
              Solicitar uma proposta
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
