import Image from "next/image";

export default function Logo() {
  return (
    <a
      href="#"
      className="brand-logo"
      aria-label="BrandVision - Início"
    >
      <Image
        src="/images/brandvision-logo.png"
        alt="BrandVision - Marketing e Estratégia"
        width={1000}
        height={205}
        priority
        className="brand-logo-image"
      />
    </a>
  );
}