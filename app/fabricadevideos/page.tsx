"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  Layers,
  Mail,
  Phone,
  Scissors,
  Sparkles,
  Upload,
  User,
  X,
} from "lucide-react";

// ─── MailerLite ──────────────────────────────────────────────────────────────
// Formulario "Fábrica de Videos con IA [2026]" → grupo "Fábrica de Videos con IA"
const MAILERLITE_ENDPOINT =
  "https://assets.mailerlite.com/jsonp/482562/forms/205950032847832692/subscribe";

// ─── Contenido ───────────────────────────────────────────────────────────────
const BENEFITS = ["Sin editar a mano", "Sin suscripciones caras", "En automático", "Funciona con Claude"];

const FORMATS = ["Reels", "TikTok", "YouTube Shorts", "Subtítulos automáticos", "Reencuadre vertical", "Títulos con gancho", "Clips en lote", "Podcasts", "Clases", "Lives"];

const TOOLS = ["Premiere Pro", "After Effects", "CapCut Pro", "Descript", "Opus Clip", "Editor por clip"];

const PAINS = [
  "Grabas una hora de podcast y terminas publicando dos o tres clips… cuando hay material para cincuenta.",
  "Editar un solo video vertical te toma una hora entre cortar, subtitular y reencuadrar.",
  "Pagar un editor por clip no escala, y hacerlo tú te roba el tiempo para crear.",
  "Sabes que necesitas publicar todos los días, pero tu edición va a la velocidad de una persona.",
];

const STEPS = [
  {
    icon: Upload,
    num: "01",
    title: "Subes tu video largo",
    desc: "Un podcast, una clase, un live o una entrevista. Horizontal y sin editar.",
  },
  {
    icon: FileText,
    num: "02",
    title: "Claude encuentra los momentos",
    desc: "Lee la transcripción y detecta los ganchos, las ideas fuertes y las frases que se comparten.",
  },
  {
    icon: Scissors,
    num: "03",
    title: "La fábrica corta y edita",
    desc: "Recorte, reencuadre vertical, subtítulos y títulos en automático, clip por clip.",
  },
  {
    icon: Layers,
    num: "04",
    title: "Exportas en lote",
    desc: "De 15 a 100 videos listos para Reels, TikTok y Shorts en un solo día.",
  },
];

const LEARN = [
  "Cómo montar tu propia fábrica de edición con Claude, aunque nunca hayas programado",
  "El flujo exacto para convertir un video horizontal en decenas de clips verticales",
  "Los prompts para que Claude elija los mejores momentos de cada episodio",
  "Subtítulos, reencuadre y títulos automáticos sin pasar horas en el editor",
  "Cómo procesar varios videos en lote mientras haces otra cosa",
  "Las herramientas de IA que complementan a Claude y cuáles puedes ignorar",
];

const FOR_WHO = [
  { title: "Podcasters", desc: "Que graban episodios largos y quieren exprimir cada minuto en redes." },
  { title: "Creadores de contenido", desc: "Que necesitan volumen diario sin vivir dentro del editor." },
  { title: "Profesionales y marcas personales", desc: "Que dan clases, lives o conferencias y quieren reutilizarlas." },
  { title: "Agencias y editores", desc: "Que quieren entregar diez veces más clips con el mismo equipo." },
];

const FAQS = [
  {
    q: "¿Necesito saber programar?",
    a: "No. Te mostramos paso a paso cómo usar Claude y cada herramienta, desde cero. Si sabes copiar, pegar y seguir instrucciones, puedes montar tu fábrica.",
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Un computador, una cuenta de Claude y tus videos largos. Te decimos exactamente qué herramientas usar y cuáles son opcionales.",
  },
  {
    q: "¿Sirve si no tengo un podcast?",
    a: "Sí. Funciona con cualquier video largo donde alguien hable: clases, lives, webinars, entrevistas o conferencias.",
  },
  {
    q: "¿Cómo recibo el acceso?",
    a: "Déjanos tus datos y quedas entre los primeros en recibirlo. Muy pronto te enviaremos el acceso y los siguientes pasos a tu correo y WhatsApp.",
  },
];

// ─── Formulario ──────────────────────────────────────────────────────────────
function AccessForm({ id, cta = "Quiero mi acceso" }: { id?: string; cta?: string }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("ml-submit", "1");
    formData.append("anticsrf", "true");

    try {
      await fetch(MAILERLITE_ENDPOINT, { method: "POST", body: formData, mode: "no-cors" });
    } catch (error) {
      console.error(error);
    }

    try {
      sessionStorage.setItem("fdv_lead_name", String(formData.get("fields[name]") || ""));
    } catch {
      /* sessionStorage no disponible */
    }
    router.push("/fabricadevideos/gracias");
  };

  const inputClass =
    "w-full bg-hera-black border border-white/10 focus:border-hera-red rounded-lg py-4 pl-12 pr-4 text-hera-white placeholder:text-hera-white/30 outline-none transition-colors duration-200";

  return (
    <form id={id} onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-hera-white/30" />
        <input type="text" name="fields[name]" placeholder="Tu nombre *" required autoComplete="given-name" className={inputClass} />
      </div>
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-hera-white/30" />
        <input type="email" name="fields[email]" placeholder="Tu mejor correo *" required autoComplete="email" className={inputClass} />
      </div>
      <div className="relative">
        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-hera-white/30" />
        <input type="tel" name="fields[phone]" placeholder="Tu WhatsApp (con indicativo) *" required autoComplete="tel" className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`group relative w-full rounded-lg bg-hera-red py-4 px-8 font-sans text-xs md:text-[13px] font-bold uppercase tracking-[0.15em] text-white transition-all overflow-hidden mt-1 ${
          isSubmitting
            ? "opacity-50 cursor-not-allowed"
            : "shadow-[0_0_24px_rgba(225,48,46,0.35)] hover:shadow-[0_0_44px_rgba(225,48,46,0.6)] hover:-translate-y-0.5 duration-300"
        }`}
      >
        <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
          <div className="relative h-full w-8 bg-white/20" />
        </div>
        <span className="relative z-10 flex items-center justify-center gap-2">
          {isSubmitting ? "Procesando..." : cta}
          {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
        </span>
      </button>

      <p className="text-[12px] text-hera-white/40 text-center leading-relaxed mt-1">
        Muy pronto te enviaremos el acceso y los siguientes pasos a tu correo y WhatsApp.
      </p>
    </form>
  );
}

// ─── Visual: 1 video largo → muchos clips ───────────────────────────────────
function FactoryVisual() {
  const clips = Array.from({ length: 12 });
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0">
      {/* Video horizontal de origen */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative aspect-video rounded-xl border border-white/10 bg-[#151515] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-hera-red animate-pulse" />
          <span className="font-sans text-[10px] font-semibold uppercase tracking-widest text-hera-white/70">Podcast · 1h 12m</span>
        </div>
        {/* Onda de audio */}
        <div className="absolute inset-x-4 bottom-4 flex items-end gap-[3px] h-10">
          {Array.from({ length: 48 }).map((_, i) => (
            <span
              key={i}
              className={`flex-1 rounded-full ${[6, 13, 21, 30, 38, 44].includes(i) ? "bg-hera-red" : "bg-white/15"}`}
              style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 1.7)) * 80)}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Conector */}
      <div className="flex items-center justify-center gap-3 py-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-hera-red/60" />
        <span className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-hera-red/30 bg-hera-red/10">
          <Sparkles className="w-3.5 h-3.5 text-hera-red" />
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-hera-red">Claude edita</span>
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-hera-red/60" />
      </div>

      {/* Clips verticales */}
      <div className="grid grid-cols-6 gap-2">
        {clips.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.7 + i * 0.06 }}
            className="relative aspect-[9/16] rounded-md border border-white/10 bg-[#151515] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-hera-red/20 to-transparent" />
            <div className="absolute bottom-1.5 inset-x-1.5 space-y-1">
              <span className="block h-[3px] rounded-full bg-white/60" />
              <span className="block h-[3px] w-2/3 rounded-full bg-white/30" />
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-3 text-right font-sans text-[11px] uppercase tracking-widest text-hera-white/40">
        + 88 clips más
      </p>
    </div>
  );
}

// ─── Página ──────────────────────────────────────────────────────────────────
export default function FabricaDeVideosPage() {
  const scrollToForm = () =>
    document.getElementById("acceso")?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <main className="min-h-screen bg-hera-black text-hera-white font-sans relative overflow-hidden">
      {/* ── Barra superior ── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-hera-black/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
          <span className="font-serif font-black text-lg tracking-widest">
            HERA<span className="text-hera-red">.</span>
          </span>
          <button
            onClick={scrollToForm}
            className="font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-hera-white/80 hover:text-hera-white border border-hera-red/50 hover:border-hera-red rounded-full px-4 py-2 shadow-[0_0_16px_rgba(225,48,46,0.25)] hover:shadow-[0_0_28px_rgba(225,48,46,0.5)] transition-all duration-300"
          >
            Quiero mi acceso
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 px-4 md:px-6">
        {/* Grid y glow de fondo */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 100%)",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[500px] bg-hera-red/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Columna texto + formulario */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-hera-red" />
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.25em] text-hera-white/60 font-semibold">
                Fábrica de Videos con IA
              </span>
            </div>

            <h1
              className="font-serif font-bold leading-[1.08] tracking-tight mb-6"
              style={{ fontSize: "clamp(34px, 5vw, 60px)" }}
            >
              Edita de <span className="text-hera-red italic">15 a 100 videos</span> en un solo día.{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #F5F5F5 0%, #E1302E 100%)" }}
              >
                En automático, con Claude.
              </span>
            </h1>

            <p className="text-hera-white/65 text-[15px] md:text-[17px] leading-relaxed max-w-xl mb-8">
              Te enseñamos a montar tu propia fábrica de edición con inteligencia artificial: subes un video largo y sales con
              decenas de clips verticales listos para publicar, <strong className="text-hera-white font-semibold">sin pasar horas en el editor.</strong>
            </p>

            <div className="bg-[#151515] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden max-w-md">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-hera-black via-hera-red to-hera-black opacity-60" />
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-hera-red mb-4">
                Asegura tu acceso
              </p>
              <AccessForm id="acceso" />
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 max-w-md">
              {BENEFITS.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-hera-white/75"
                >
                  <Check className="w-3.5 h-3.5 text-hera-red" strokeWidth={3} />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Columna visual */}
          <FactoryVisual />
        </div>
      </section>

      {/* ── FRANJA DE FORMATOS ── */}
      <div className="relative border-t border-white/5 py-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[...FORMATS, ...FORMATS].map((f, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 whitespace-nowrap font-serif text-lg md:text-xl font-bold text-hera-white/80">
              {f}
              <span className="w-1.5 h-1.5 rounded-full bg-hera-red" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* ── CIFRAS ── */}
      <section className="border-y border-white/5 bg-[#0a0a0a] px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {[
            { value: "15–100", label: "videos editados" },
            { value: "1 día", label: "de trabajo" },
            { value: "0", label: "horas cortando a mano" },
          ].map((s) => (
            <div key={s.label} className="py-8 md:py-10 text-center">
              <p className="font-serif text-4xl md:text-5xl font-bold text-hera-white">{s.value}</p>
              <p className="mt-2 font-sans text-[11px] md:text-xs uppercase tracking-[0.2em] text-hera-white/45">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROBLEMA ── */}
      <section className="px-4 md:px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow text-center mb-4">01 · El cuello de botella</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center leading-tight mb-12">
            Tu contenido no tiene un problema de ideas. <span className="text-hera-red italic">Tiene un problema de edición.</span>
          </h2>
          <div className="flex flex-col gap-4">
            {PAINS.map((p) => (
              <div key={p} className="bg-[#121212] border border-white/5 rounded-2xl p-5 md:p-6 flex items-start gap-4 hover:bg-[#151515] transition-colors">
                <div className="mt-0.5 bg-white/5 p-1.5 rounded-full text-hera-white/40 shrink-0">
                  <X className="w-4 h-4" strokeWidth={2.5} />
                </div>
                <p className="text-hera-white/70 text-[15px] md:text-[17px] leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ── */}
      <section className="px-4 md:px-6 py-20 md:py-28 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="eyebrow text-center mb-4">02 · Cómo funciona</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center leading-tight mb-14 max-w-3xl mx-auto">
            Un video largo entra. <span className="text-hera-red italic">Una semana de contenido sale.</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 p-px rounded-xl overflow-hidden">
            {STEPS.map(({ icon: Icon, num, title, desc }) => (
              <div key={num} className="bg-[#121212] p-7 md:p-8 flex flex-col gap-4 hover:bg-[#151515] transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl border border-hera-red/30 bg-hera-red/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-hera-red" />
                  </div>
                  <span className="font-serif text-4xl font-black text-hera-red/20 group-hover:text-hera-red/60 transition-colors">{num}</span>
                </div>
                <h3 className="font-serif text-xl font-bold">{title}</h3>
                <p className="text-hera-white/60 text-[15px] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERRAMIENTAS ── */}
      <section className="relative px-4 md:px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-full h-[400px] bg-hera-red/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="eyebrow mb-4">03 · Herramientas</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Deja de pagar por <span className="text-hera-red italic">cada herramienta.</span>
          </h2>
          <p className="text-hera-white/60 text-[15px] md:text-[17px] leading-relaxed max-w-2xl mx-auto mb-12">
            Programas de edición, apps de clips, suscripciones mensuales o un editor por cada video. La fábrica pone a Claude
            en el centro y reemplaza buena parte de eso.
          </p>

          <div className="flex flex-col items-center gap-8">
            <ul className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {TOOLS.map((t) => (
                <li
                  key={t}
                  className="relative flex items-center gap-2 rounded-full border border-white/10 bg-[#151515] px-4 py-2 text-[13px] md:text-sm text-hera-white/40 line-through decoration-hera-red decoration-2"
                >
                  <X className="w-3.5 h-3.5 text-hera-red no-underline" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>

            <div className="h-10 w-px bg-gradient-to-b from-white/10 to-hera-red" aria-hidden="true" />

            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-hera-red/20 blur-xl" aria-hidden="true" />
              <div className="relative flex items-center gap-3 rounded-2xl border border-hera-red/40 bg-[#151515] px-6 py-4 shadow-[0_0_40px_rgba(225,48,46,0.25)]">
                <div className="w-10 h-10 rounded-xl bg-hera-red/15 border border-hera-red/40 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-hera-red" />
                </div>
                <div className="text-left">
                  <p className="font-serif text-lg md:text-xl font-bold leading-tight">Claude + tu fábrica</p>
                  <p className="text-[12px] text-hera-white/50">Un solo flujo, en automático</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUÉ VAS A APRENDER ── */}
      <section className="px-4 md:px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="eyebrow mb-4">04 · Lo que vas a aprender</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Tu propia fábrica de edición, <span className="text-hera-red italic">funcionando para ti.</span>
            </h2>
            <p className="text-hera-white/60 text-[15px] md:text-[17px] leading-relaxed">
              No es un curso de edición. Es el sistema para que la edición deje de depender de tus horas, con Claude como el
              centro de toda la operación.
            </p>
          </div>
          <ul className="lg:col-span-7 bg-[#151515] border border-white/5 rounded-2xl p-7 md:p-10 space-y-6">
            {LEARN.map((item) => (
              <li key={item} className="flex items-start gap-4">
                <div className="mt-0.5 bg-hera-red/10 p-1 rounded-full border border-hera-red/30 shrink-0">
                  <Check className="w-4 h-4 text-hera-red" strokeWidth={3} />
                </div>
                <span className="text-hera-white/80 text-[15px] md:text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PARA QUIÉN ── */}
      <section className="px-4 md:px-6 py-20 md:py-28 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="eyebrow text-center mb-4">05 · Para quién es</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center leading-tight mb-12">
            Si ya grabas, <span className="text-hera-red italic">ya tienes la materia prima.</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOR_WHO.map((f) => (
              <div key={f.title} className="bg-[#121212] border border-white/5 rounded-2xl p-6 md:p-8 hover:border-hera-red/30 transition-colors">
                <h3 className="font-serif text-xl md:text-2xl font-bold mb-2">{f.title}</h3>
                <p className="text-hera-white/60 text-[15px] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 md:px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow text-center mb-4">06 · Preguntas frecuentes</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center leading-tight mb-12">Antes de que preguntes</h2>
          <div className="flex flex-col divide-y divide-white/5 border-y border-white/5">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="font-serif text-lg md:text-xl font-bold">{f.q}</span>
                  <span className="text-hera-red text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-hera-white/60 text-[15px] md:text-base leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative px-4 md:px-6 py-20 md:py-28 border-t border-white/5 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[400px] bg-hera-red/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="relative max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-hera-red/20 bg-hera-red/5 mb-6">
            <Clock className="w-3.5 h-3.5 text-hera-red" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-hera-red/90">Tu próximo episodio puede ser 50 videos</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            Deja de editar. <span className="text-hera-red italic">Empieza a producir.</span>
          </h2>
          <p className="text-hera-white/60 text-[15px] md:text-[17px] leading-relaxed mb-10">
            Déjanos tus datos y sé de los primeros en recibir el acceso a la Fábrica de Videos con IA.
          </p>
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-6 md:p-8 text-left">
            <AccessForm cta="Quiero mi fábrica de videos" />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0a0a0a] border-t border-white/5 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[11px] md:text-xs text-hera-white/40 tracking-wide">
            © {new Date().getFullYear()} Hera Digital. Todos los derechos reservados.
          </span>
          <span className="font-serif font-black text-xl tracking-widest text-hera-white/80">HERA</span>
          <div className="flex items-center gap-4 text-[11px] md:text-xs text-hera-white/40">
            <a href="/privacy-policy" className="hover:text-hera-white/80 transition-colors">Privacidad</a>
            <a href="/terminos-y-condiciones" className="hover:text-hera-white/80 transition-colors">Términos</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
