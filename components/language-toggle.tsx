"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (newLanguage: "en" | "es") => {
    console.log(`Changing language from ${language} to ${newLanguage}`);
    setLanguage(newLanguage);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative overflow-hidden bg-gradient-to-br from-secondary/10 via-accent/10 to-primary/10 border border-secondary/20 hover:border-secondary/40 hover:bg-secondary/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-secondary/30 cursor-pointer group"
        >
          <Globe className="h-[1.2rem] w-[1.2rem] text-secondary group-hover:text-accent transition-colors duration-300" />
          <span className="absolute top-1 right-1 text-[8px] font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            {language.toUpperCase()}
          </span>
          <span className="sr-only">Toggle language</span>
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-40 glass-surface border-secondary/20 shadow-xl"
      >
        <DropdownMenuItem
          onClick={() => handleLanguageChange("en")}
          className={`cursor-pointer hover:bg-secondary/10 hover:text-secondary transition-all duration-200 ${
            language === "en"
              ? "bg-secondary/10 text-secondary font-medium"
              : ""
          }`}
        >
          <span className="mr-2 text-sm">🇺🇸</span>
          English
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleLanguageChange("es")}
          className={`cursor-pointer hover:bg-secondary/10 hover:text-secondary transition-all duration-200 ${
            language === "es"
              ? "bg-secondary/10 text-secondary font-medium"
              : ""
          }`}
        >
          <span className="mr-2 text-sm">🇪🇸</span>
          Español
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
