"use client";

import "@/app/globals.css";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "@/../public/logo.png"
import Image from "next/image";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/treinamentos", label: "Treinamentos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/faq", label: "FAQ" },
  { href: "/contato", label: "Atendimento PJ" },
] as const;

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        !scrolled
          ? "sticky top-0 z-40 w-full border-b border-transparent bg-background/80 backdrop-blur transition-all"
          : "sticky top-0 z-40 w-full border-b border-transparent bg-background/80 backdrop-blur transition-all border-border shadow-[0_1px_0_rgba(0,0,0,0.02)]"
      }
    >
      <div className="container-page flex h-20 items-center justify-between gap-6 ">
        <Link href={"/"} className="flex items-center gap-2.5">
          <span className="">
            <Image src={Logo} alt="Logo Mapa da Segurança" height={54} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-tight text-foreground">
              Mapa da Segurança
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground leading-3">
              Treinamentos <br /> Ocupacionais e de <br /> Segurança do Trabalho
              {/* Treinamentos em NR */}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                href={item.href}
                key={item.href}
                className={
                  !active
                    ? "rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    : "rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground bg-surface-muted"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/carrinho"
            aria-label="Carrinho"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ShoppingBag size={16} />
            {/* <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              
            </span> */
            /* ISSO VAI SER ALTERADO QUANDO A PESSOA COLOCAR NO CARRINHO */}
          </Link>
          <Link
            href="/contato"
            className="inline-flex items-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-(--shadow-glow) transition-transform hover:-translate-y-px"
          >
            Fale conosco
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="p-2.75 rounded-full border border-border cursor-pointer md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <Link
                href="/carrinho"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium"
              >
                <ShoppingBag size={16} /> Carrinho
              </Link>
              <Link
                href="/contato"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white"
              >
                Fale conosco
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
