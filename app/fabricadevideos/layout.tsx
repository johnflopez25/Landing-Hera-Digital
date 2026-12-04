import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fábrica de Videos con IA",
  description:
    "Edita de 15 a 100 videos en un solo día, en automático, con Claude y herramientas de IA. Convierte tus podcasts y videos largos en clips listos para publicar.",
  alternates: {
    canonical: "/fabricadevideos",
  },
  openGraph: {
    title: "Fábrica de Videos con IA — Hera Digital",
    description:
      "Edita de 15 a 100 videos en un día, en automático, con Claude. Convierte un solo video largo en semanas de contenido.",
    type: "website",
    locale: "es_CO",
    url: "https://heradigital.co/fabricadevideos",
  },
};

export default function FabricaDeVideosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
