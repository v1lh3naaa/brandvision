
import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

function allowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const configured = (process.env.BRANDVISION_ALLOWED_ORIGINS || "")
    .split(",")
    .map((value) => value.trim().replace(/\/$/, ""))
    .filter(Boolean);

  const defaults = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://brandvision-five.vercel.app",
  ];

  return [...new Set([...defaults, ...configured])].includes(
    origin.replace(/\/$/, "")
  );
}

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  if (!allowedOrigin(request)) {
    return NextResponse.json(
      { error: "Origem do pedido não autorizada." },
      { status: 403 }
    );
  }

  const contentLength = Number(
    request.headers.get("content-length") || 0
  );

  if (contentLength > 2_000) {
    return NextResponse.json(
      { error: "Pedido demasiado grande." },
      { status: 413 }
    );
  }

  let body: { website?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Pedido inválido." },
      { status: 400 }
    );
  }

  // Bots simples que preencham o campo-armadilha recebem uma resposta neutra.
  if (
    typeof body?.website === "string" &&
    body.website.trim()
  ) {
    return NextResponse.json({ success: true });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    console.error("Configuração do Upstash incompleta.");

    return NextResponse.json(
      { error: "Serviço temporariamente indisponível." },
      { status: 503 }
    );
  }

  try {
    const redis = new Redis({ url, token });

    const limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "brandvision:ratelimit:contact-form",
    });

    const result = await limiter.limit(clientIp(request));

    if (!result.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((result.reset - Date.now()) / 1000)
      );

      return NextResponse.json(
        {
          error:
            "Atingiu o limite de solicitações. Aguarde alguns minutos antes de tentar novamente.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfter) },
        }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro no controlo de frequência:", error);

    return NextResponse.json(
      {
        error:
          "Não foi possível validar o pedido. Tente novamente.",
      },
      { status: 503 }
    );
  }
}
