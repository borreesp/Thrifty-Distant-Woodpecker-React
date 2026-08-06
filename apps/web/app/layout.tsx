import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { AuthShell } from "../components/auth/AuthShell";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "HybridForce MVP",
  description: "Dashboard del atleta hibrido - Next.js + Expo monorepo"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <AuthShell>{children}</AuthShell>
        </Providers>
      </body>
    </html>
  );
}
