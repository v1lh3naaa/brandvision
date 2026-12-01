
import Image from "next/image";

const footerLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Perguntas frequentes", href: "#faq" },
  { label: "Contactos", href: "#contactos" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#inicio" aria-label="BrandVision - Início">
            <Image
              src="/images/brandvision-logo.png"
              alt="BrandVision"
              width={1000}
              height={205}
              className="footer-logo"
            />
          </a>

          <p>
            Estratégia, criatividade e performance para
            marcas que querem crescer e ir mais longe.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>Navegação</h3>
          {footerLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-services">
          <h3>As nossas áreas</h3>
          <a href="#servicos">Consultoria Estratégica</a>
          <a href="#servicos">Marketing e Publicidade</a>
          <a href="#servicos">Tráfego Pago</a>
        </div>

        <div className="footer-contact">
          <h3>Vamos conversar?</h3>
          <p>
            Tem um projecto em mente? Estamos disponíveis
            para conhecer os seus objectivos.
          </p>
          <a href="#contactos" className="footer-cta">
            Fale connosco <span>→</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BrandVision.
          Todos os direitos reservados.
        </p>
        <span>Veja mais longe.</span>
      </div>
    </footer>
  );
}
