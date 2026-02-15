import { useState } from "react";
import { translations } from "../i18n/translations";
import { motion } from "framer-motion";
import {
  Activity,
  BedDouble,
  Pill,
  AlertTriangle,
  Shield,
  Warehouse,
  ScanLine,
  Brain,
  BarChart3,
  Network
} from "lucide-react";

export default function Home() {
  const [lang, setLang] = useState<"es" | "en" | "pt">("es");
  const t = translations[lang];

  return (
    <div className="bg-white text-black min-h-screen">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="demo-nav-inner">
        <a href="http://127.0.0.1:5500/index.html#" className="back-btn">
          ← Volver a Signos
        </a>
      </div>
          <h1 className="text-xl font-semibold tracking-tight text-blue-600">
            ClinicOS
          </h1>

          <div className="flex gap-4 text-sm">
            <button
              onClick={() => setLang("es")}
              className={`${lang === "es" ? "text-blue-600" : "hover:opacity-60"}`}
            >
              ES
            </button>
            <button
              onClick={() => setLang("en")}
              className={`${lang === "en" ? "text-blue-600" : "hover:opacity-60"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("pt")}
              className={`${lang === "pt" ? "text-blue-600" : "hover:opacity-60"}`}
            >
              PT
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-44 pb-40 px-8 text-center max-w-6xl mx-auto overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 opacity-30 blur-3xl rounded-full"></div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-7xl font-semibold leading-tight tracking-tight"
        >
          {t.heroTitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-8 text-xl text-gray-500 max-w-3xl mx-auto"
        >
          {t.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex justify-center gap-6"
        >
          <button className="px-10 py-4 bg-blue-600 text-white rounded-full text-sm tracking-wide hover:opacity-90 transition">
            {t.heroCTA}
          </button>

          <button className="px-10 py-4 border border-black rounded-full text-sm hover:bg-black hover:text-white transition">
            Ver demo
          </button>
        </motion.div>
      </section>

      {/* PROBLEM */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h3 className="text-4xl font-semibold mb-20">{t.problemTitle}</h3>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<AlertTriangle size={22} />} text={t.problem1} />
            <FeatureCard icon={<Shield size={22} />} text={t.problem2} />
            <FeatureCard icon={<Pill size={22} />} text={t.problem3} />
            <FeatureCard icon={<Warehouse size={22} />} text={t.problem4} />
            <FeatureCard icon={<Brain size={22} />} text={t.problem5} />
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h3 className="text-4xl font-semibold mb-20">{t.solutionTitle}</h3>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<ScanLine size={22} />} text={t.solution1} />
            <FeatureCard icon={<Shield size={22} />} text={t.solution2} />
            <FeatureCard icon={<BedDouble size={22} />} text={t.solution3} />
            <FeatureCard icon={<Warehouse size={22} />} text={t.solution4} />
            <FeatureCard icon={<Activity size={22} />} text={t.solution5} />
            <FeatureCard
              icon={<AlertTriangle size={22} />}
              text={t.solution6}
            />
            <FeatureCard icon={<Brain size={22} />} text={t.solution7} />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h3 className="text-4xl font-semibold mb-20">Cómo funciona</h3>

          <div className="grid md:grid-cols-4 gap-12 text-gray-600">
            <Step number="01" text="Escaneo NFC o QR del paciente" />
            <Step number="02" text="Validación automática de medicación" />
            <Step number="03" text="Registro en tiempo real" />
            <Step number="04" text="Predicción IA + reposición automática" />
          </div>
        </div>
      </section>

      {/* WALLBOARD DEMO */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h3 className="text-4xl font-semibold mb-16">{t.wallboardTitle}</h3>

          <div className="grid md:grid-cols-4 gap-10">
            <StatCard label={t.wallboardBeds} value="82%" />
            <StatCard label={t.wallboardPatients} value="124" />
            <StatCard label={t.wallboardMeds} value="386" />
            <StatCard label={t.wallboardAlerts} value="3" />
          </div>
        </div>
      </section>

      {/* OPERATIONS */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-medium mb-6">
              Botiquines inteligentes
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Stock por sala con trazabilidad completa por profesional, horario
              y paciente.
            </p>
          </div>

          <DemoCard
            icon={<ScanLine size={28} />}
            title="Escaneo QR / NFC"
            description="Identificación automática y validación segura."
          />
        </div>
      </section>

      {/* PHARMACY */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-medium mb-6">
              Farmacia central automatizada
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Reposición automática basada en consumo real y predicción con
              modelo ML.
            </p>
          </div>

          <DemoCard
            icon={<Warehouse size={28} />}
            title="Picking automático"
            description="Órdenes generadas sin intervención manual."
          />
        </div>
      </section>

      {/* PLATFORM */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <h2 className="text-5xl font-semibold text-center mb-20">
          Plataforma clínica conectada
        </h2>

        <div className="grid md:grid-cols-4 gap-16 text-center">
          <Feature
            icon={<Network size={28} />}
            title="Infraestructura conectada"
            text="Pacientes, camas, stock y farmacia en tiempo real."
          />
          <Feature
            icon={<Brain size={28} />}
            title="Motor IA"
            text="Predicción de consumo y optimización automática."
          />
          <Feature
            icon={<BarChart3 size={28} />}
            title="Inteligencia operativa"
            text="Wallboards con detección de alertas críticas."
          />
          <Feature
            icon={<Shield size={28} />}
            title="Trazabilidad total"
            text="Auditoría completa de cada evento clínico."
          />
        </div>
      </section>

      {/* AI ENGINE */}
      <section className="py-32 bg-black text-white text-center px-6">
        <h2 className="text-5xl font-semibold mb-6">
          Motor propietario de optimización IA
        </h2>

        <p className="text-neutral-400 max-w-2xl mx-auto text-xl">
          Modelado de series temporales. Predicción dinámica de buffers.
          Generación autónoma de órdenes.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          <StatDark value="94%" label="Precisión predictiva" />
          <StatDark value="-38%" label="Reducción quiebres" />
          <StatDark value="-22%" label="Optimización inventario" />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 text-center">
        <h3 className="text-5xl font-bold mb-10">{t.ctaTitle}</h3>

        <button className="px-10 py-5 bg-blue-600 text-white rounded-full text-sm hover:opacity-90 transition">
          {t.ctaButton}
        </button>
      </section>
    </div>
  );
}

/* COMPONENTS */

function StatCard({ label, value }: any) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white rounded-3xl p-14 shadow-lg border border-gray-100"
    >
      <h4 className="text-6xl font-semibold mb-6 tracking-tight">
        {value}
      </h4>
      <p className="text-gray-500 text-lg">{label}</p>
    </motion.div>
  );
}

function Step({ number, text }: any) {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center"
    >
      <div className="text-3xl font-semibold mb-6 text-black/40">
        {number}
      </div>
      <p className="max-w-xs">{text}</p>
    </motion.div>
  );
}

function DemoCard({ icon, title, description }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="border rounded-3xl p-10 shadow-sm"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-2xl font-medium mb-4">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </motion.div>
  );
}

function StatDark({ value, label }: any) {
  return (
    <div>
      <h3 className="text-4xl font-bold mb-2 text-white">{value}</h3>
      <p className="text-neutral-400">{label}</p>
    </div>
  );
}

function Feature({ icon, title, text }: any) {
  return (
    <div>
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-neutral-500">{text}</p>
    </div>
  );
}

function FeatureCard({ icon, text }: any) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="
        bg-white
        border border-gray-100
        rounded-3xl
        p-10
        shadow-sm
        text-left
        flex
        gap-4
        items-start
      "
    >
      <div className="text-black/60">{icon}</div>
      <p className="text-gray-600 leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}