"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { Check, Mail, MessageCircle } from "lucide-react";

export default function FabricaGraciasPage() {
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      setName((sessionStorage.getItem("fdv_lead_name") || "").trim().split(" ")[0]);
    } catch {
      /* sessionStorage no disponible */
    }
  }, []);

  return (
    <main className="min-h-screen bg-hera-black text-hera-white font-sans flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Conversión: esta página solo se alcanza tras enviar el formulario */}
      <Script
        id="fdv-lead-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            if (window.fbq) { fbq('track', 'Lead', { content_name: 'Fabrica de Videos con IA' }); }
            if (window.gtag) { gtag('event', 'generate_lead', { event_category: 'Fabrica de Videos', event_label: 'Registro completado' }); }
          `,
        }}
      />

      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] max-w-full h-[500px] bg-hera-red/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full text-center flex flex-col items-center">
        <div className="relative mb-8 flex items-center justify-center w-20 h-20">
          <span className="absolute inline-flex h-full w-full rounded-full bg-hera-red/20 animate-ping" />
          <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-hera-red shadow-[0_0_35px_rgba(225,48,46,0.5)]">
            <Check className="w-7 h-7 text-white" strokeWidth={3} />
          </div>
        </div>

        <p className="eyebrow mb-4">Acceso reservado</p>
        <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-6">
          {name ? `${name}, ya` : "Ya"} estás dentro de la <span className="text-hera-red italic">Fábrica de Videos.</span>
        </h1>
        <p className="text-hera-white/65 text-[15px] md:text-[17px] leading-relaxed mb-10">
          Tu lugar quedó reservado. Muy pronto te enviaremos el acceso; mientras tanto, ten en cuenta esto:
        </p>

        <div className="w-full bg-[#151515] border border-white/10 rounded-2xl p-6 md:p-8 text-left space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 shrink-0 rounded-xl border border-hera-red/30 bg-hera-red/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-hera-red" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold mb-1">Revisa tu correo</h2>
              <p className="text-hera-white/60 text-[15px] leading-relaxed">
                Ahí te llegará el acceso próximamente. Si no ves nuestros mensajes, búscalos en Promociones o Spam y márcalos como importantes.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 shrink-0 rounded-xl border border-hera-red/30 bg-hera-red/10 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-hera-red" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold mb-1">Atento a tu WhatsApp</h2>
              <p className="text-hera-white/60 text-[15px] leading-relaxed">
                Por ahí también te avisaremos apenas el acceso esté listo, con los siguientes pasos.
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/fabricadevideos"
          className="mt-10 text-[12px] uppercase tracking-[0.2em] text-hera-white/40 hover:text-hera-white/80 transition-colors"
        >
          ← Volver
        </Link>
      </div>
    </main>
  );
}
