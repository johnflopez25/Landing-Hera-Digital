import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acceso reservado — Fábrica de Videos con IA",
  description: "Tu acceso a la Fábrica de Videos con IA quedó reservado.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FabricaGraciasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
