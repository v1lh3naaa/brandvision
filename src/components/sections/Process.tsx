
const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Conhecemos o seu negócio, identificamos desafios e analisamos oportunidades para compreender onde estamos e onde queremos chegar.",
    label: "Compreender",
  },
  {
    number: "02",
    title: "Estratégia",
    description:
      "Definimos objectivos, prioridades e um plano de acção alinhado com a realidade e as ambições da sua empresa.",
    label: "Planear",
  },
  {
    number: "03",
    title: "Execução e optimização",
    description:
      "Colocamos as soluções em prática, acompanhamos o desempenho e ajustamos as acções para melhorar continuamente.",
    label: "Evoluir",
  },
];

export default function Process() {
  return (
    <section className="process-section">
      <div className="process-heading">
        <span className="section-eyebrow">
          A NOSSA METODOLOGIA
        </span>

        <h2>
          Do planeamento à execução.
          <span> Crescimento com direcção.</span>
        </h2>

        <p>
          Um processo estruturado para transformar desafios
          em oportunidades e ideias em acções concretas.
        </p>
      </div>

      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-card" key={step.number}>
            <div className="process-card-number">
              {step.number}
            </div>

            <span className="process-label">
              {step.label}
            </span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
