"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Menu, X, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  locale: string;
}

export function Navbar({ locale }: NavbarProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "architecture", label: t("nav.architecture") },
    { href: "tools", label: t("nav.tools") },
    { href: "commands", label: t("nav.commands") },
    { href: "services", label: t("nav.services") },
    { href: "security", label: t("nav.security") },
    { href: "multi-agent", label: t("nav.multiAgent") },
  ];

  const isActive = (href: string) => {
    return pathname.includes(href);
  };

  const baseUrl = locale === "en" ? "" : `/${locale}`;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg-primary bg-opacity-80 backdrop-blur-xl">
      <div className="container-base flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={baseUrl || "/"} className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold bg-gradient-cyan-white bg-clip-text text-transparent">
            {t("nav.logo")}
          </span>
          <span className="text-xs font-bold text-cyan tracking-widest uppercase">
            {t("nav.decoded")}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`${baseUrl}/${link.href}/`}
              className={cn(
                "text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "text-cyan"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <Link
              href={`/en${pathname.slice(3)}`}
              className={cn(
                "text-xs font-medium px-2 py-1 rounded transition-colors",
                locale === "en"
                  ? "text-cyan"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              EN
            </Link>
            <span className="text-text-tertiary">/</span>
            <Link
              href={`/zh${pathname.slice(3)}`}
              className={cn(
                "text-xs font-medium px-2 py-1 rounded transition-colors",
                locale === "zh"
                  ? "text-cyan"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              中文
            </Link>
          </div>

          {/* GitHub Link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-cyan transition-colors"
          >
            <GitBranch size={20} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-text-secondary hover:text-text-primary"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-bg-secondary">
          <div className="container-base py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`${baseUrl}/${link.href}/`}
                className={cn(
                  "block px-3 py-2 rounded text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-cyan bg-bg-primary"
                    : "text-text-secondary hover:text-text-primary"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
