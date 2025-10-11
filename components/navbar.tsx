"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import {
  PrivyUserButton,
  PrivyLoginButton,
} from "@/components/auth/privy-user-button";
import { useLanguage } from "@/components/providers/language-provider";
import {
  Coins,
  LayoutDashboard,
  ArrowLeftRight,
  Users,
  BookOpen,
  Calendar,
  Building2,
  Loader2,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout, isCheckingCompanyRole } = useAuth();
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Check if user is on company onboarding flow
  const isOnCompanyOnboarding =
    pathname?.includes("/company/onboarding") || false;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show navbar at top of page
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide on scroll down, show on scroll up
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const getNavItems = () => {
    const baseItems = [
      { href: "/", label: t("home"), icon: Coins },
      { href: "/about", label: t("about"), icon: Users },
      { href: "/glossary", label: t("glossary"), icon: BookOpen },
    ];

    // Mostrar items mientras se verifica el rol
    if (isCheckingCompanyRole && isAuthenticated) {
      return [
        baseItems[0],
        { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
        { href: "/events", label: t("events"), icon: Calendar },
        ...baseItems.slice(1),
      ];
    }

    if (isAuthenticated && user && user.role === "user") {
      return [
        baseItems[0],
        { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
        { href: "/events", label: t("events"), icon: Calendar },
        { href: "/swap", label: t("swap"), icon: ArrowLeftRight },
        ...baseItems.slice(1),
      ];
    }

    if (isAuthenticated && user?.role === "company") {
      return [
        baseItems[0],
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/events", label: t("events"), icon: Calendar },
        ...baseItems.slice(1),
      ];
    }

    return [
      baseItems[0],
      { href: "/events", label: "Events", icon: Calendar },
      ...baseItems.slice(1),
    ];
  };

  const navItems = getNavItems();
  // Company onboarding removed - now handled by Privy

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-border/50 glass-surface-strong shadow-lg shadow-black/5 transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-18 items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-3 group transition-all duration-300 cursor-pointer"
            >
              <div className="h-12 w-12 relative">
                <Image
                  src="/logo.png"
                  alt="UnitPoints Logo"
                  fill
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                  priority
                  onError={(e) => {
                    // Fallback to default icon if logo doesn't exist
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <span className="font-display font-bold text-2xl group-hover:text-primary transition-colors duration-300">
                UnitPoints
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      size="sm"
                      className={`gap-2 px-4 py-2 transition-all duration-300 hover:scale-102 cursor-pointer ${
                        isActive
                          ? "bg-primary/20 text-primary shadow-md shadow-primary/20 hover:bg-primary/25"
                          : "hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "" : ""}`} />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Indicador de verificación de rol */}
            {isAuthenticated && isCheckingCompanyRole && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                <Loader2 className="h-3 w-3 animate-spin text-primary" />
                <span className="text-xs text-primary font-medium">
                  Verificando rol...
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 p-1 rounded-lg bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border border-primary/10">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            {isAuthenticated && user ? (
              <PrivyUserButton />
            ) : (
              <PrivyLoginButton />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
