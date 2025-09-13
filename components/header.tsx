// components/Header.tsx
"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="relative top-0 left-0 w-full z-50 bg-pet-secondary text-pet-accent shadow-lg border-b border-pet-primary/20">
      <div className="container flex items-center justify-between py-3 mx-auto px-4 md:px-8">
        {/* Logo e nome */}
        <div className="flex items-center gap-3">
          <Image
            src="/logoPet.webp"
            alt="Logo Pet"
            width={45}
            height={45}
            className="sm:w-[65px] sm:h-[65px] rounded-full shadow-md"
          />
          <span className="font-bold text-2xl sm:text-4xl text-pet-soft">
            Love<span className="text-pet-accent">Pet</span>
          </span>
        </div>

        {/* Menu hambúrguer */}
        <button
          className="md:hidden text-pet-accent hover:text-pet-soft transition-colors p-2 rounded-lg hover:bg-pet-primary/20"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {mounted && open ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>

        {/* Navegação */}
        <nav
          className={`${
            mounted && open ? "block" : "hidden"
          } absolute top-full z-50 left-0 w-full bg-pet-secondary/95 backdrop-blur-sm md:static md:flex md:items-center md:gap-8 md:bg-transparent md:w-auto p-6 md:p-0 border-t border-pet-primary/20 md:border-0`}
        >
          <Link
            href="/"
            className="block py-3 md:py-0 text-pet-soft hover:text-pet-accent transition-colors font-medium"
            onClick={() => setOpen(false)}
          >
            Início
          </Link>
          <Link
            href="#about"
            className="block py-3 md:py-0 text-pet-soft hover:text-pet-accent transition-colors font-medium"
            onClick={() => setOpen(false)}
          >
            Sobre
          </Link>
          <Link
            href="#services"
            className="block py-3 md:py-0 text-pet-soft hover:text-pet-accent transition-colors font-medium"
            onClick={() => setOpen(false)}
          >
            Serviços
          </Link>
          <Link
            href="#contact"
            className="block py-3 md:py-0 text-pet-soft hover:text-pet-accent transition-colors font-medium"
            onClick={() => setOpen(false)}
          >
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
