import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { Resend } from "resend";

const configuredOrigins = (
  process.env.BRANDVISION_ALLOWED_ORIGINS || ""
)
  .split(",")
  .map((value) => value.trim().replace(/\/$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://brandvision-five.vercel.app",
  ...configuredOrigins,
];

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");

  return (
    !!origin &&
    allowedOrigins.includes(origin.replace(/\/$/, ""))
  );
}

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const allowedServices = [
  "consultoria",
  "marketing",
  "trafego",
  "outro",
];

const packageLabels: Record<string, string> = {
  BUSINESS_CHECK: "Business Check",
  BUSINESS_GROWTH: "Business Growth",
  BUSINESS_PARTNER: "Business Partner",
  ESSENCIAL: "Essencial",
  CRESCIMENTO: "Crescimento",
  PERFORMANCE: "Performance",
};

const allowedAdditionalServices: Record<string, string[]> = {
  consultoria: [
    "Análise SWOT — 35.000 Kz",
    "Estudo de concorrência — 50.000 Kz",
    "Plano de negócios simplificado — 100.000 Kz",
    "Planeamento estratégico — 120.000 Kz",
    "Diagnóstico de posicionamento — 60.000 Kz",
    "Consultoria comercial / vendas — 75.000 Kz",
    "Sessão de orientação empresarial — 30.000 Kz",
  ],

  trafego: [
    "Campanha avulsa — 35.000 Kz",
    "Arte adicional — 10.000 Kz",
    "Texto publicitário adicional — 7.500 Kz",
    "Configuração de conta publicitária — 25.000 Kz",
    "Auditoria de campanhas — 30.000 Kz",
    "Consultoria — 35.000 Kz",
    "Configuração de Google Ads — 40.000 Kz",
  ],

  marketing: [
    "Criação de logótipo",
    "Design de materiais publicitários",
    "Campanhas de marketing",
    "Consultoria de marketing",
    "Produção de conteúdos visuais",
    "Manual de identidade visual",
  ],

  outro: [],
};

const serviceLabels: Record<string, string> = {
  consultoria: "Consultoria Estratégica e Empresarial",
  marketing: "Marketing e Publicidade",
  trafego: "Gestão de Tráfego Pago",
  outro: "Mais de um serviço / Outro",
};

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Origem não autorizada." },
      { status: 403 }
    );
  }

  const contentLength = Number(
    request.headers.get("content-length") || 0
  );

  if (contentLength > 20_000) {
    return NextResponse.json(
      { error: "Pedido demasiado grande." },
      { status: 413 }
    );
  }

  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Dados inválidos." },
      { status: 400 }
    );
  }

  // Campo-armadilha para detectar bots.
  if (
    typeof body.website === "string" &&
    body.website.trim()
  ) {
    return NextResponse.json({ success: true });
  }

  const name = cleanString(body.name, 120);
  const company = cleanString(body.company, 160);
  const email = cleanString(body.email, 254).toLowerCase();
  const phone = cleanString(body.phone, 40);
  const service = cleanString(body.service, 40);
  const activityArea = cleanString(body.activity_area, 150);
  const packageName = cleanString(body.package_name, 150);
  const message = cleanString(body.message, 3000);

  const additionalServices = Array.isArray(body.additional_services)
    ? body.additional_services
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (
    !name ||
    !email ||
    !phone ||
    !service ||
    !message
  ) {
    return NextResponse.json(
      { error: "Preencha todos os campos obrigatórios." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Endereço de email inválido." },
      { status: 400 }
    );
  }

  if (!allowedServices.includes(service)) {
    return NextResponse.json(
      { error: "Serviço inválido." },
      { status: 400 }
    );
  }

  if (
    service === "consultoria" &&
    (!packageName || !packageLabels[packageName])
  ) {
    return NextResponse.json(
      { error: "Seleccione um pacote válido." },
      { status: 400 }
    );
  }

  if (
    service === "trafego" &&
    (!packageName || !packageLabels[packageName])
  ) {
    return NextResponse.json(
      { error: "Seleccione um pacote válido." },
      { status: 400 }
    );
  }

  if (
    (service === "marketing" || service === "outro") &&
    packageName
  ) {
    return NextResponse.json(
      { error: "Este serviço não utiliza pacotes." },
      { status: 400 }
    );
  }

  const validServices = allowedAdditionalServices[service] || [];

  if (
    additionalServices.length > 10 ||
    additionalServices.some(
      (item) => !validServices.includes(item)
    )
  ) {
    return NextResponse.json(
      { error: "Serviços adicionais inválidos." },
      { status: 400 }
    );
  }

  // Verificação do Upstash Redis.
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) {
    console.error("Configuração Upstash incompleta.");

    return NextResponse.json(
      { error: "Serviço temporariamente indisponível." },
      { status: 503 }
    );
  }

  try {
    const redis = new Redis({
      url: redisUrl,
      token: redisToken,
    });

    const limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "brandvision:ratelimit:contact-email",
    });

    const limitResult = await limiter.limit(getClientIp(request));

    if (!limitResult.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((limitResult.reset - Date.now()) / 1000)
      );

      return NextResponse.json(
        {
          error:
            "Atingiu o limite de solicitações. Aguarde alguns minutos.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfter) },
        }
      );
    }
  } catch (error) {
    console.error("Erro no rate limit:", error);

    return NextResponse.json(
      { error: "Não foi possível validar o pedido." },
      { status: 503 }
    );
  }

  const contactEmail = process.env.CONTACT_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey || !contactEmail) {
    console.error("Configuração de email incompleta.");

    return NextResponse.json(
      { error: "Serviço de email não configurado." },
      { status: 503 }
    );
  }

  // Inicializar o Resend apenas durante a execução do pedido.
  const resend = new Resend(resendApiKey);

  const safeName = escapeHtml(name);
  const safeCompany = escapeHtml(company);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeActivityArea = escapeHtml(activityArea);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const safePackage = escapeHtml(
    packageLabels[packageName] || packageName
  );

  const safeAdditionalServices = additionalServices
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const serviceLabel = serviceLabels[service];

  try {
    const internalEmail = await resend.emails.send({
      from: "BrandVision <onboarding@resend.dev>",
      to: [contactEmail],
      subject: `Novo pedido de contacto — ${serviceLabel}`,
      html: `
        <h2>Novo pedido de contacto</h2>
        <p><strong>Nome:</strong> ${safeName}</p>
        <p><strong>Empresa:</strong> ${safeCompany || "Não informado"}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Telefone:</strong> ${safePhone}</p>
        <p><strong>Serviço:</strong> ${escapeHtml(serviceLabel)}</p>
        <p><strong>Área de actividade:</strong> ${safeActivityArea || "Não informado"}</p>
        <p><strong>Pacote:</strong> ${safePackage || "Não aplicável"}</p>
        <p><strong>Serviços adicionais:</strong></p>
        <ul>${safeAdditionalServices || "<li>Nenhum</li>"}</ul>
        <p><strong>Mensagem:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    if (internalEmail.error) {
      console.error("Erro no email interno:", internalEmail.error);

      return NextResponse.json(
        { error: "Não foi possível enviar a notificação." },
        { status: 502 }
      );
    }

    const customerEmail = await resend.emails.send({
      from: "BrandVision <onboarding@resend.dev>",
      to: [email],
      subject: "Recebemos o seu pedido — BrandVision",
      html: `
        <h2>Olá, ${safeName}!</h2>
        <p>Recebemos o seu pedido de contacto.</p>
        <p>A nossa equipa irá analisar a sua solicitação e entrará em contacto consigo.</p>
        <p><strong>Serviço solicitado:</strong> ${escapeHtml(serviceLabel)}</p>
        <p>Obrigado por escolher a BrandVision.</p>
        <p><strong>Veja mais longe.</strong></p>
      `,
    });

    if (customerEmail.error) {
      console.error("Erro no email de confirmação:", customerEmail.error);

      return NextResponse.json(
        {
          success: true,
          warning:
            "O pedido foi registado, mas não foi possível enviar o email de confirmação.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pedido enviado com sucesso.",
    });
  } catch (error) {
    console.error("Erro no envio de emails:", error);

    return NextResponse.json(
      { error: "Ocorreu um erro ao enviar o pedido." },
      { status: 500 }
    );
  }
}
