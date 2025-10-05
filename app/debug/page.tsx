"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function DebugPage() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by not rendering theme-dependent content until mounted
  if (!mounted) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <h1 className="text-3xl font-bold mb-6">Debug Page - Loading...</h1>
        <Card>
          <CardHeader>
            <CardTitle>Loading...</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Initializing theme and language providers...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-6">Debug Page - Theme & Language</h1>

      <Card>
        <CardHeader>
          <CardTitle>Theme Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Current theme: {theme || "Loading..."}</p>
          <div className="flex gap-2">
            <Button onClick={() => setTheme("light")}>Light</Button>
            <Button onClick={() => setTheme("dark")}>Dark</Button>
            <Button onClick={() => setTheme("system")}>System</Button>
          </div>
          <div className="p-4 bg-background border border-border rounded">
            <p className="text-foreground">
              This text should change color based on theme. Background:
              bg-background, Text: text-foreground
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Language Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Current language: {language || "Loading..."}</p>
          <div className="flex gap-2">
            <Button onClick={() => setLanguage("en")}>English</Button>
            <Button onClick={() => setLanguage("es")}>Español</Button>
          </div>
          <div className="space-y-2">
            <p>
              <strong>Blockchain:</strong> {t("blockchain")}
            </p>
            <p>
              <strong>Frontend:</strong> {t("frontend")}
            </p>
            <p>
              <strong>Home:</strong> {t("home")}
            </p>
            <p>
              <strong>About:</strong> {t("about")}
            </p>
            <p>
              <strong>Dashboard:</strong> {t("dashboard")}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Debug Info</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-sm bg-muted p-4 rounded">
            {JSON.stringify(
              {
                theme: theme || "not-loaded",
                language: language || "not-loaded",
                mounted,
                userAgent: typeof window !== "undefined" ? "Client" : "Server",
              },
              null,
              2
            )}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
