"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Translation dictionaries
const translations = {
  en: {
    // Navbar
    home: "Home",
    about: "About",
    glossary: "Glossary",
    dashboard: "Dashboard",
    events: "Events",
    swap: "Swap",
    dao: "DAO",
    login: "Login",
    logout: "Logout",
    profile: "Profile",
    settings: "Settings",
    myAccount: "My Account",

    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    create: "Create",

    // Dashboard
    welcome: "Welcome",
    totalPoints: "Total Points",
    level: "Level",
    rank: "Rank",
    badges: "Badges",
    leaderboard: "Leaderboard",
    quickActions: "Quick Actions",
    notifications: "Notifications",

    // About page
    aboutUs: "About Us",
    ourPurpose: "Our Purpose",
    ourMission: "Our Mission",
    ourVision: "Our Vision",
    ourValues: "Our Values",
    meetTheTeam: "Meet the Team",
    techStack: "Tech Stack",
    builtWithModern:
      "Built with the most modern and reliable Web3 technologies",
    blockchain: "Blockchain",
    frontend: "Frontend",
    tools: "Tools",
    features: "Features",
    wantToBePartOfRevolution: "Want to be part of the revolution?",
    joinDiscordCommunity: "Join Discord Community",

    // Glossary
    searchTerms: "Search terms...",
    allCategories: "All Categories",
    basics: "Basics",
    technical: "Technical",
    governance: "Governance",
    polkadot: "Polkadot",
    defi: "DeFi",
    unitpoints: "UnitPoints",
    showingTerms: "Showing",
    terms: "terms",
    term: "term",
    noTermsFound: "No terms found",
    tryAdjustingSearch:
      "Try adjusting your search or selecting a different category.",

    // Theme
    toggleTheme: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",

    // Language
    language: "Language",
    english: "English",
    spanish: "Spanish",
  },
  es: {
    // Navbar
    home: "Inicio",
    about: "Acerca de",
    glossary: "Glosario",
    dashboard: "Panel",
    events: "Eventos",
    swap: "Intercambio",
    dao: "DAO",
    login: "Iniciar Sesión",
    logout: "Cerrar Sesión",
    profile: "Perfil",
    settings: "Configuración",
    myAccount: "Mi Cuenta",

    // Common
    loading: "Cargando...",
    error: "Error",
    success: "Éxito",
    cancel: "Cancelar",
    save: "Guardar",
    delete: "Eliminar",
    edit: "Editar",
    create: "Crear",

    // Dashboard
    welcome: "Bienvenido",
    totalPoints: "Puntos Totales",
    level: "Nivel",
    rank: "Rango",
    badges: "Insignias",
    leaderboard: "Tabla de Líderes",
    quickActions: "Acciones Rápidas",
    notifications: "Notificaciones",

    // About page
    aboutUs: "Acerca de Nosotros",
    ourPurpose: "Nuestro Propósito",
    ourMission: "Nuestra Misión",
    ourVision: "Nuestra Visión",
    ourValues: "Nuestros Valores",
    meetTheTeam: "Conoce al Equipo",
    techStack: "Stack Tecnológico",
    builtWithModern:
      "Construido con las tecnologías Web3 más modernas y confiables",
    blockchain: "Blockchain",
    frontend: "Frontend",
    tools: "Herramientas",
    features: "Características",
    wantToBePartOfRevolution: "¿Quieres ser parte de la revolución?",
    joinDiscordCommunity: "Únete a la Comunidad de Discord",

    // Glossary
    searchTerms: "Buscar términos...",
    allCategories: "Todas las Categorías",
    basics: "Básicos",
    technical: "Técnico",
    governance: "Gobernanza",
    polkadot: "Polkadot",
    defi: "DeFi",
    unitpoints: "UnitPoints",
    showingTerms: "Mostrando",
    terms: "términos",
    term: "término",
    noTermsFound: "No se encontraron términos",
    tryAdjustingSearch:
      "Intenta ajustar tu búsqueda o seleccionar una categoría diferente.",

    // Theme
    toggleTheme: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",

    // Language
    language: "Idioma",
    english: "Inglés",
    spanish: "Español",
  },
};

type Language = "en" | "es";
type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load language from localStorage
    try {
      const savedLanguage = localStorage.getItem("language") as Language;
      if (savedLanguage && (savedLanguage === "en" || savedLanguage === "es")) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.log("Could not load language from localStorage");
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    console.log("Setting language to:", lang); // Debug log
    setLanguage(lang);
    try {
      localStorage.setItem("language", lang);
    } catch (error) {
      console.log("Could not save language to localStorage");
    }
  };

  const t = (key: TranslationKey): string => {
    if (!mounted) return key; // Return key during SSR
    const translation =
      translations[language]?.[key] || translations.en[key] || key;
    return translation;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
