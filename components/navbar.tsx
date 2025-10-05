"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/providers/language-provider";
import {
  Coins,
  LayoutDashboard,
  ArrowLeftRight,
  Users,
  BookOpen,
  LogIn,
  LogOut,
  User,
  Building2,
  Settings,
  Calendar,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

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
    // If user is on company onboarding, restrict navigation
    const isOnCompanyOnboarding = pathname === "/company/onboarding";

    const baseItems = [
      { href: "/", label: t("home"), icon: Coins },
      { href: "/about", label: t("about"), icon: Users },
      { href: "/glossary", label: t("glossary"), icon: BookOpen },
    ];

    // During company onboarding, only allow logout - no navigation
    if (isOnCompanyOnboarding) {
      return [];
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
        { href: "/company/dashboard", label: "Company", icon: Building2 },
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
  const isOnCompanyOnboarding = pathname === "/company/onboarding";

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
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-xl group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-105">
                <Coins className="h-6 w-6 text-white" />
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
            <div className="flex items-center gap-2 p-1 rounded-lg bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border border-primary/10">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="gap-3 px-4 py-2 glass-surface border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105"
                  >
                    <User className="h-4 w-4" />
                    {user.name ||
                      user.email ||
                      (user.walletAddress
                        ? `${user.walletAddress.slice(
                            0,
                            6
                          )}...${user.walletAddress.slice(-4)}`
                        : "User")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 glass-surface-strong border-primary/20"
                >
                  <DropdownMenuLabel className="text-glow">
                    {isOnCompanyOnboarding
                      ? "Complete Onboarding"
                      : t("myAccount")}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {!isOnCompanyOnboarding && user.role !== "company" && (
                    <DropdownMenuItem
                      asChild
                      className="hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        {t("dashboard")}
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {!isOnCompanyOnboarding && user.role === "company" && (
                    <>
                      <DropdownMenuItem
                        asChild
                        className="hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <Link href="/company/dashboard">
                          <Building2 className="mr-2 h-4 w-4" />
                          Company Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        asChild
                        className="hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <Link href="/company/settings">
                          <Settings className="mr-2 h-4 w-4" />
                          Settings
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  {isOnCompanyOnboarding && (
                    <DropdownMenuItem
                      disabled
                      className="text-muted-foreground"
                    >
                      <Building2 className="mr-2 h-4 w-4" />
                      Navigation disabled during onboarding
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {t("logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                className="gap-3 px-6 py-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/50 hover:scale-105 button-glow"
              >
                <Link href="/auth/login">
                  <LogIn className="h-4 w-4" />
                  {t("login")}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
