
"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

const consultingPackages = [
  { value: "BUSINESS_CHECK", label: "Business Check — 75.000 Kz" },
  { value: "BUSINESS_GROWTH", label: "Business Growth — 200.000 Kz" },
  { value: "BUSINESS_PARTNER", label: "Business Partner — 300.000 Kz/mês" },
];

const trafficPackages = [
  { value: "ESSENCIAL", label: "Essencial — 75.000 Kz/mês" },
  { value: "CRESCIMENTO", label: "Crescimento — 150.000 Kz/mês" },
  { value: "PERFORMANCE", label: "Performance — 300.000 Kz/mês" },
];

const consultingAdditionalServices = [
  "Análise SWOT — 35.000 Kz",
  "Estudo de concorrência — 50.000 Kz",
  "Plano de negócios simplificado — 100.000 Kz",
  "Planeamento estratégico — 120.000 Kz",
  "Diagnóstico de posicionamento — 60.000 Kz",
  "Consultoria comercial / vendas — 75.000 Kz",
  "Sessão de orientação empresarial — 30.000 Kz",
];

const trafficAdditionalServices = [
  "Campanha avulsa — 35.000 Kz",
  "Arte adicional — 10.000 Kz",
  "Texto publicitário adicional — 7.500 Kz",
  "Configuração de conta publicitária — 25.000 Kz",
  "Auditoria de campanhas — 30.000 Kz",
  "Consultoria — 35.000 Kz",
  "Configuração de Google Ads — 40.000 Kz",
];

const marketingServices = [
  "Criação de logótipo",
  "Design de materiais publicitários",
  "Campanhas de marketing",
  "Consultoria de marketing",
  "Produção de conteúdos visuais",
  "Manual de identidade visual",
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedAdditionalServices, setSelectedAdditionalServices] =
    useState<string[]>([]);
  const [website, setWebsite] = useState("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "warning";
    message: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("servico");
    const packageName = params.get("pacote");
    const requestedItem = params.get("item");

    if (
      service === "consultoria" ||
      service === "marketing" ||
      service === "trafego" ||
      service === "outro"
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedService(service);
    }

    const validPackages = [
      "BUSINESS_CHECK",
      "BUSINESS_GROWTH",
      "BUSINESS_PARTNER",
      "ESSENCIAL",
      "CRESCIMENTO",
      "PERFORMANCE",
    ];

    if (packageName && validPackages.includes(packageName)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedPackage(packageName);
    }

    if (
      service === "marketing" &&
      requestedItem &&
      marketingServices.includes(requestedItem)
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedAdditionalServices([requestedItem]);
    }
  }, []);

  const availablePackages =
    selectedService === "consultoria"
      ? consultingPackages
      : selectedService === "trafego"
        ? trafficPackages
        : [];

  const availableAdditionalServices =
    selectedService === "consultoria"
      ? consultingAdditionalServices
      : selectedService === "trafego"
        ? trafficAdditionalServices
        : selectedService === "marketing"
          ? marketingServices
          : [];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setFeedback(null);

    // Campo-armadilha: se estiver preenchido, não processar o pedido.
    if (website.trim()) {
      setLoading(false);
      return;
    }

    const requestData = {
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      activity_area: String(formData.get("activity_area") || ""),
      package_name: String(formData.get("package_name") || ""),
      message: String(formData.get("message") || ""),
      additional_services: selectedAdditionalServices,
      website: "",
    };

    try {
      // 1. Validar a origem e verificar o limite de pedidos.
      const guardResponse = await fetch("/api/contact/guard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ website: "" }),
      });

      if (!guardResponse.ok) {
        const guardResult = await guardResponse.json().catch(() => ({}));

        setFeedback({
          type: "error",
          message:
            guardResult.error ||
            "Não foi possível validar o pedido. Tente novamente mais tarde.",
        });

        return;
      }

      // 2. Registar o pedido no Supabase.
      const { error } = await supabase.from("contact_requests").insert({
        name: requestData.name,
        company: requestData.company || null,
        email: requestData.email,
        phone: requestData.phone,
        service: requestData.service,
        activity_area: requestData.activity_area || null,
        package_name: requestData.package_name || null,
        additional_services: requestData.additional_services,
        message: requestData.message || null,
      });

      if (error) {
        console.error("Erro ao guardar pedido:", error.message);

        setFeedback({
          type: "error",
          message: "Não foi possível registar o pedido. Tente novamente.",
        });

        return;
      }

      // 3. Enviar a notificação por e-mail.
      const emailResponse = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!emailResponse.ok) {
        console.error(
          "Erro na notificação por e-mail:",
          await emailResponse.text()
        );

        form.reset();
        setSelectedService("");
        setSelectedPackage("");
        setSelectedAdditionalServices([]);
        setWebsite("");

        setFeedback({
          type: "warning",
          message:
            "A sua solicitação foi registada. A nossa equipa poderá consultar o pedido, embora tenha ocorrido um problema no envio da notificação por e-mail.",
        });

        return;
      }

      const emailResult = await emailResponse.json().catch(() => ({}));

      form.reset();
      setSelectedService("");
      setSelectedPackage("");
      setSelectedAdditionalServices([]);
      setWebsite("");

      if (emailResult.warning) {
        setFeedback({
          type: "warning",
          message:
            "A sua solicitação foi registada, mas não foi possível enviar o email de confirmação.",
        });
      } else {
        setFeedback({
          type: "success",
          message:
            "Recebemos a sua solicitação! A nossa equipa entrará em contacto brevemente para compreender melhor as necessidades do seu negócio.",
        });
      }
    } catch (error) {
      console.error("Erro ao processar pedido:", error);

      setFeedback({
        type: "error",
        message:
          "Ocorreu um erro. Verifique a sua ligação e tente novamente.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-section" id="contactos">
      <div className="contact-container">
        <div className="contact-content">
          <span className="section-eyebrow">VAMOS CONVERSAR</span>

          <h2>
            A sua próxima grande ideia
            <span> começa aqui.</span>
          </h2>

          <p>
            Conte-nos os seus objectivos e descubra como podemos ajudar a sua
            empresa a crescer com estratégia, criatividade e visão.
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
            <h3>Solicitar um serviço</h3>
            <p>
              Preencha os dados da sua empresa. A nossa equipa analisará a
              solicitação e entrará em contacto consigo.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Campo invisível utilizado como protecção contra bots. */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                padding: 0,
                margin: "-1px",
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            >
              <label htmlFor="contact-website">
                Não preencher este campo
              </label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Nome completo</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="O seu nome"
                  maxLength={120}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-company">Nome da empresa</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Nome da empresa"
                  maxLength={160}
                  required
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
                  maxLength={254}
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
                  maxLength={40}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-activity">
                Área de actividade da empresa
              </label>
              <input
                id="contact-activity"
                name="activity_area"
                type="text"
                placeholder="Ex.: Comércio, Saúde, Construção..."
                maxLength={150}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-service">Serviço pretendido</label>
              <select
                id="contact-service"
                name="service"
                value={selectedService}
                onChange={(event) => {
                  setSelectedService(event.target.value);
                  setSelectedPackage("");
                  setSelectedAdditionalServices([]);
                }}
                required
              >
                <option value="">Seleccione um serviço</option>
                <option value="consultoria">
                  Consultoria Estratégica e Empresarial
                </option>
                <option value="marketing">Marketing e Publicidade</option>
                <option value="trafego">Tráfego Pago</option>
                <option value="outro">Mais de um serviço / Outro</option>
              </select>
            </div>

            {(selectedService === "consultoria" ||
              selectedService === "trafego") && (
              <div className="form-group">
                <label htmlFor="contact-package">Pacote seleccionado</label>
                <select
                  id="contact-package"
                  name="package_name"
                  value={selectedPackage}
                  onChange={(event) => setSelectedPackage(event.target.value)}
                  required
                >
                  <option value="">Seleccione um pacote</option>
                  {availablePackages.map((pkg) => (
                    <option key={pkg.value} value={pkg.value}>
                      {pkg.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(selectedService === "consultoria" ||
              selectedService === "trafego" ||
              selectedService === "marketing") && (
              <div className="form-group additional-services-group">
                <label>
                  {selectedService === "marketing"
                    ? "Serviços pretendidos"
                    : "Serviços adicionais (opcional)"}
                </label>

                <p className="additional-services-description">
                  {selectedService === "marketing"
                    ? "Seleccione um ou vários serviços que pretende contratar."
                    : "Seleccione os serviços complementares que pretende incluir na sua solicitação."}
                </p>

                <div className="additional-services-list">
                  {availableAdditionalServices.map((service) => (
                    <label
                      key={service}
                      className="additional-service-option"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAdditionalServices.includes(service)}
                        onChange={(event) => {
                          if (event.target.checked) {
                            setSelectedAdditionalServices((previous) => [
                              ...previous,
                              service,
                            ]);
                          } else {
                            setSelectedAdditionalServices((previous) =>
                              previous.filter((item) => item !== service)
                            );
                          }
                        }}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="contact-message">
                Descreva as necessidades da sua empresa
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                maxLength={3000}
                placeholder="Conte-nos um pouco sobre a sua empresa e os desafios que pretende resolver..."
                required
              />
            </div>

            {feedback && (
              <div
                className={`form-feedback ${feedback.type}`}
                role="status"
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <AlertCircle size={19} />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="loading-icon" />
                  A enviar...
                </>
              ) : (
                <>
                  Enviar solicitação
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            <small className="form-notice">
              Os seus dados serão utilizados exclusivamente para analisar e
              responder à sua solicitação de contacto.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}
