"use client";

import { cn } from "@/lib/utils";
import {
  Facebook,
  Instagram,
  MessageCircle,
  Music,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  socialLinks?: {
    platform: "whatsapp" | "instagram" | "facebook" | "tiktok" | "youtube";
    url: string;
  }[];
}

interface TeamProps {
  title?: string;
  subtitle?: string;
  members?: TeamMember[];
  className?: string;
}

const defaultMembers: TeamMember[] = [
  {
    name: "Ração para cães",
    role: "Premium Quality",
    imageUrl: "/golden.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Ração para gatos",
    role: "High Nutrition",
    imageUrl: "/whiskas.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Brinquedos",
    role: "Fun & Play",
    imageUrl: "/natural.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Acessórios",
    role: "Style & Comfort",
    imageUrl: "/primier.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Medicamentos",
    role: "Health Care",
    imageUrl: "/royal.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Higiene",
    role: "Clean & Fresh",
    imageUrl: "/cat-hero.png",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Casinhas",
    role: "Cozy Homes",
    imageUrl: "/hero-dog.webp",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    name: "Transporte",
    role: "Safe Travel",
    imageUrl: "/logoPet.webp",
    socialLinks: [
      { platform: "whatsapp", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "tiktok", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
];

const socialIconMap = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Music,
  youtube: Youtube,
};

export default function ProdutosCards({
  title = "Produtos",
  subtitle = "Qualidade e variedade para seu pet",
  members = defaultMembers,
  className,
}: TeamProps) {
  return (
    <section className={cn("py-16 bg-pet-background", className)}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-pet-text-primary sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-pet-text-secondary">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member, index) => (
            <div
              key={index}
              className={`
                group relative overflow-hidden rounded-2xl bg-pet-soft shadow-lg border border-pet-primary/10
                hover-lift transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-pet-primary/30
                delay-${Math.min(index * 100 + 100, 500)}
              `}
            >
              <div className="relative h-48 overflow-hidden rounded-t-2xl bg-pet-warm">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  width={300}
                  height={200}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-pet-text-primary">
                  {member.name}
                </h3>
                <p className="mb-4 text-pet-text-secondary">{member.role}</p>

                {member.socialLinks && (
                  <div className="flex space-x-3">
                    {member.socialLinks.map((link, linkIndex) => {
                      const IconComponent = socialIconMap[link.platform];
                      return (
                        <Link
                          key={linkIndex}
                          href={link.url}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pet-warm text-pet-text-secondary transition-all duration-300 hover:bg-pet-primary hover:text-pet-soft transform hover:scale-110"
                          aria-label={`${member.name} on ${link.platform}`}
                        >
                          <IconComponent className="h-4 w-4" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-pet-primary rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
