
const values = [
  {
    number: "01",
    title: "Visão estratégica",
    description:
      "Pensamos além do imediato e construímos caminhos orientados para o futuro.",
  },
  {
    number: "02",
    title: "Criatividade",
    description:
      "Desenvolvemos soluções diferenciadoras, relevantes e alinhadas com cada marca.",
  },
  {
    number: "03",
    title: "Compromisso",
    description:
      "Trabalhamos com responsabilidade, proximidade e dedicação aos objectivos dos nossos clientes.",
  },
];

export default function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-container">
        <div className="about-content">
          <span className="section-eyebrow">
            QUEM SOMOS
          </span>

          <h2>
            Mais do que marketing.
            <span> Uma visão para o crescimento.</span>
          </h2>

          <p>
            A BrandVision é uma consultoria que integra
            estratégia empresarial, marketing e publicidade
            e tráfego pago para apoiar empresas na construção
            de marcas fortes e negócios preparados para crescer.
          </p>

          <p>
            Acreditamos que cada negócio tem potencial para
            ir mais longe quando existe uma visão clara,
            uma estratégia consistente e uma execução orientada.
          </p>

          <a href="#contactos" className="primary-button">
            Vamos conversar <span>→</span>
          </a>
        </div>

        <div className="about-visual">
          <div className="about-visual-inner">
            <span>BRANDVISION</span>
            <strong>Veja mais longe.</strong>
            <div className="about-decoration">BV</div>
          </div>
        </div>
      </div>

      <div className="values-container">
        <div className="values-heading">
          <span className="section-eyebrow">
            O QUE NOS DEFINE
          </span>
          <h3>Os valores que orientam o nosso trabalho.</h3>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span>{value.number}</span>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
