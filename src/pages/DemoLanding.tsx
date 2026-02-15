import { motion } from "framer-motion";
import { Brain, Shield, BarChart3, Network } from "lucide-react";

export default function DemoLanding() {
  return (
    <div className="bg-white text-black">

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-semibold tracking-tight"
        >
          The Operating System<br />for Modern Clinics
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-xl text-neutral-500 max-w-2xl"
        >
          AI-driven clinical infrastructure.
          Real-time logistics.
          Autonomous medication systems.
        </motion.p>
      </section>

      {/* PROBLEM */}
      <section className="py-32 max-w-5xl mx-auto text-center px-6">
        <h2 className="text-4xl font-semibold mb-6">
          Healthcare runs on manual systems.
        </h2>
        <p className="text-xl text-neutral-500">
          Inventory errors, stock-outs, delayed coordination and
          fragmented data cost hospitals millions annually.
        </p>
      </section>

      {/* MARKET */}
      <section className="py-32 bg-neutral-50 text-center px-6">
        <h2 className="text-4xl font-semibold mb-12">
          $12B+ Global Clinical Operations Market
        </h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <Stat value="30%" label="Inventory inefficiency average" />
          <Stat value="$3M" label="Annual loss per mid-size hospital" />
          <Stat value="18%" label="Growth in smart hospital tech" />
        </div>
      </section>

      {/* PLATFORM */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <h2 className="text-5xl font-semibold text-center mb-20">
          A Fully Connected Clinical Platform
        </h2>

        <div className="grid md:grid-cols-4 gap-16 text-center">

          <Feature
            icon={<Network size={28} />}
            title="Connected Infrastructure"
            text="Patients, rooms, staff, inventory and pharmacy unified in real time."
          />

          <Feature
            icon={<Brain size={28} />}
            title="AI Optimization Engine"
            text="Predictive medication demand and occupancy modeling."
          />

          <Feature
            icon={<BarChart3 size={28} />}
            title="Live Operational Intelligence"
            text="Wallboard dashboards with critical alert detection."
          />

          <Feature
            icon={<Shield size={28} />}
            title="Full Audit & Compliance"
            text="Complete traceability for every medication event."
          />

        </div>
      </section>

      {/* AI ENGINE */}
      <section className="py-32 bg-black text-white text-center px-6">
        <h2 className="text-5xl font-semibold mb-6">
          Proprietary AI Optimization Engine
        </h2>

        <p className="text-neutral-400 max-w-2xl mx-auto text-xl">
          Time-series consumption modeling.
          Dynamic buffer prediction.
          Autonomous picking order generation.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          <StatDark value="94%" label="Prediction Accuracy" />
          <StatDark value="-38%" label="Stock-Out Reduction" />
          <StatDark value="-22%" label="Inventory Optimization" />
        </div>
      </section>

      {/* SCALE */}
      <section className="py-32 text-center px-6">
        <h2 className="text-5xl font-semibold mb-6">
          Built to Scale Across Networks
        </h2>
        <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
          Multi-clinic deployment.
          Centralized warehouse management.
          Cross-facility AI optimization.
        </p>
      </section>

      {/* CLOSING */}
      <section className="py-32 text-center px-6">
        <h2 className="text-6xl font-semibold">
          ClinicOS
        </h2>
        <p className="text-xl text-neutral-500 mt-6">
          Clinical infrastructure. Reinvented.
        </p>
      </section>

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

function Stat({ value, label }: any) {
  return (
    <div>
      <h3 className="text-4xl font-bold mb-2">{value}</h3>
      <p className="text-neutral-500">{label}</p>
    </div>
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