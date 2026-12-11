import {
  BriefcaseBusiness,
  Megaphone,
  ChartNoAxesCombined,
  Check,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    Icon: BriefcaseBusiness,
    title: "Consultoria Estratégica e Empresarial",
    description:
      "Transformamos desafios empresariais em oportunidades através de planeamento, análise e estratégias orientadas para o crescimento.",
    features: [
      "Diagnóstico empresarial",
      "Planeamento estratégico",
      "Organização e desenvolvimento",
    ],
    href: "/servicos/consultoria-estrategica",
  },
  {
    number: "02",
    Icon: Megaphone,
    title: "Marketing e Publicidade",
    description:
      "Construímos marcas relevantes e desenvolvemos estratégias de comunicação para aproximar empresas dos seus clientes.",
    features: [
      "Identidade e posicionamento de marca",
      "Gestão de comunicação",
      "Campanhas publicitárias",
    ],
    href: "/servicos/marketing-publicidade",
  },
  {
    number: "03",
    Icon: ChartNoAxesCombined,
    title: "Tráfego Pago",
    description:
      "Criamos e optimizamos campanhas digitais para aumentar a visibilidade, atrair potenciais clientes e apoiar as vendas.",
    features: [
      "Publicidade nas redes sociais",
      "Campanhas Google Ads",
      "Monitorização e optimização",
    ],
    href: "/servicos/trafego-pago",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="servicos">
      <div className="services-heading">
        <span className="section-eyebrow">
          O QUE FAZEMOS
        </span>

        <h2>
          Soluções que transformam
          <span> visão em resultados.</span>
        </h2>

        <p>
          Combinamos estratégia, criatividade e tecnologia
          para ajudar empresas a crescer e marcas a destacarem-se.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const ServiceIcon = service.Icon;

          return (
            <article
              className="service-card"
              key={service.number}
            >
              <div className="service-card-top">
                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  <ServiceIcon
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={service.href}
                className="service-link"
              >
                Conhecer serviço
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
