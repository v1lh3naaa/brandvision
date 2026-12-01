
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "FAQs", href: "#faq" },
  { label: "Contactos", href: "#contactos" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 700) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <a href="#inicio" className="brand-logo" onClick={closeMenu}>
        <Image
          src="/images/brandvision-logo.png"
          alt="BrandVision - Marketing e Estratégia"
          width={1000}
          height={205}
          priority
          className="brand-logo-image"
        />
      </a>

      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        type="button"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((previous) => !previous)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="main-navigation"
        className={`main-nav ${menuOpen ? "menu-open" : ""}`}
        aria-label="Navegação principal"
      >
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a href="#contactos" className="header-cta" onClick={closeMenu}>
        Agendar reunião <span aria-hidden="true">→</span>
      </a>

      {menuOpen && (
        <button
          type="button"
          className="menu-backdrop"
          aria-label="Fechar menu"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}
