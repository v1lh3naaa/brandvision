
"use client";

import { useState } from "react";

const questions = [
  {
    question: "Que serviços a BrandVision disponibiliza?",
    answer:
      "A BrandVision integra três áreas principais: consultoria estratégica e empresarial, marketing e publicidade e gestão de tráfego pago.",
  },
  {
    question: "A BrandVision trabalha com pequenas e grandes empresas?",
    answer:
      "Sim. As soluções podem ser adaptadas à dimensão, aos objectivos e às necessidades de cada negócio.",
  },
  {
    question: "Como posso contratar os serviços?",
    answer:
      "Pode entrar em contacto connosco através do formulário de contacto ou solicitar uma reunião para apresentar as necessidades da sua empresa.",
  },
  {
    question: "Como funciona o processo de trabalho?",
    answer:
      "O nosso método está organizado em três etapas: diagnóstico, definição da estratégia e execução com acompanhamento e optimização.",
  },
  {
    question: "É possível contratar apenas um serviço?",
    answer:
      "Sim. Pode contratar individualmente qualquer uma das nossas áreas de especialização ou combinar diferentes serviços.",
  },
  {
    question: "Como posso solicitar uma proposta comercial?",
    answer:
      "Entre em contacto com a nossa equipa, partilhe os seus objectivos e necessidades. Poderemos então avaliar o projecto e preparar uma proposta adequada.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <span className="section-eyebrow">
            TEM ALGUMA DÚVIDA?
          </span>

          <h2>
            Perguntas frequentes.
            <span> Respostas claras.</span>
          </h2>

          <p>
            Reunimos algumas respostas para ajudar a conhecer
            melhor os nossos serviços e a nossa forma de trabalhar.
          </p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <article className="faq-item" key={index}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
