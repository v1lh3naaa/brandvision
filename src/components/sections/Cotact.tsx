
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contactos">
      <div className="contact-container">
        <div className="contact-content">
          <span className="section-eyebrow">
            VAMOS CONVERSAR
          </span>

          <h2>
            A sua próxima grande ideia
            <span> começa aqui.</span>
          </h2>

          <p>
            Conte-nos os seus objectivos e descubra como
            podemos ajudar a sua empresa a crescer com
            estratégia, criatividade e visão.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Mail size={22} strokeWidth={1.8} />
              </span>
              <div>
                <small>E-mail</small>
                <strong>Contacto oficial a definir</strong>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Phone size={22} strokeWidth={1.8} />
              </span>
              <div>
                <small>Telefone / WhatsApp</small>
                <strong>Contacto oficial a definir</strong>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MapPin size={22} strokeWidth={1.8} />
              </span>
              <div>
                <small>Localização</small>
                <strong>Luanda, Angola</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <h3>Solicitar uma reunião</h3>
            <p>
              Preencha os seus dados. A nossa equipa poderá
              conhecer melhor o seu projecto.
            </p>
          </div>

          <form className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Nome completo</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="O seu nome"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-company">Empresa</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Nome da empresa"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-email">E-mail</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="exemplo@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">Telefone</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+244 900 000 000"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-service">
                Serviço pretendido
              </label>
              <select
                id="contact-service"
                name="service"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Seleccione um serviço
                </option>
                <option value="consultoria">
                  Consultoria Estratégica e Empresarial
                </option>
                <option value="marketing">
                  Marketing e Publicidade
                </option>
                <option value="trafego">
                  Tráfego Pago
                </option>
                <option value="outro">
                  Mais de um serviço / Outro
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                Fale-nos sobre o seu projecto
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Descreva brevemente as suas necessidades..."
              />
            </div>

            <button type="button" className="contact-submit">
              Enviar pedido
              <ArrowRight size={18} strokeWidth={2} />
            </button>

            <small className="form-notice">
              Formulário em fase de preparação. O envio será
              activado na integração técnica.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}
