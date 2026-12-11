
import type { MetadataRoute } from "next";

const baseUrl = "https://brandvision-five.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/servicos/consultoria-estrategica`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/servicos/marketing-publicidade`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/servicos/trafego-pago`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
