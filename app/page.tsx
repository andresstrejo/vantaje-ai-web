export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.16),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8">
          <header className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-white/5 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
                <span className="bg-gradient-to-br from-blue-500 to-cyan-300 bg-clip-text text-xl font-semibold text-transparent">
                  V
                </span>
              </div>
              <div>
                <p className="text-lg font-semibold tracking-wide">Vantaje AI</p>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  Automatización estratégica
                </p>
              </div>
            </div>
            <a
              href="#contacto"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              Agenda una asesoría
            </a>
          </header>

          <div className="grid items-center gap-14 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-cyan-200">
                IA aplicada a resultados
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">
                Automatiza lo tedioso para liderar lo importante.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Diseñamos soluciones de inteligencia artificial y automatización para empresas que buscan
                optimizar procesos, reducir costos operativos y ganar velocidad de ejecución con una imagen
                corporativa, clara y profesional.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#servicios"
                  className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
                >
                  Conocer servicios
                </a>
                <a
                  href="#contacto"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/5"
                >
                  Solicitar diagnóstico
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl shadow-cyan-950/30">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Eficiencia operativa</p>
                    <p className="text-2xl font-semibold">Panel Ejecutivo</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    Activo
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Procesos automatizados", "+68%"],
                    ["Tiempo ahorrado", "32 h/sem"],
                    ["Leads gestionados", "+145%"],
                    ["Errores manuales", "-41%"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                    >
                      <p className="text-sm text-slate-400">{label}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-sm text-slate-400">Integraciones clave</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
                    {["CRM", "WhatsApp", "Email", "Dashboards", "APIs", "Agentes IA"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
          {[
            [
              "Diagnóstico estratégico",
              "Analizamos procesos, cuellos de botella y oportunidades reales de automatización.",
            ],
            [
              "Implementación elegante",
              "Integramos soluciones funcionales con una experiencia clara, ordenada y profesional.",
            ],
            [
              "Acompañamiento continuo",
              "Damos seguimiento para asegurar adopción, rendimiento y mejora continua.",
            ],
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl border border-white/8 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Servicios</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            Soluciones diseñadas para crecimiento y control.
          </h2>
          <p className="mt-4 leading-8 text-slate-300">
            Cada servicio está pensado para empresas que requieren automatización real, orden operativo y una
            ejecución tecnológica alineada con objetivos de negocio.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "Automatización de procesos",
              "Optimización de tareas repetitivas para reducir carga operativa y errores.",
            ],
            [
              "Agentes con IA",
              "Asistentes inteligentes para atención, seguimiento, clasificación y soporte.",
            ],
            [
              "Integración de sistemas",
              "Conexión entre CRM, email, mensajería, dashboards y otras herramientas clave.",
            ],
            [
              "Consultoría estratégica",
              "Diseño de roadmap digital para implementar IA con enfoque ejecutivo y rentable.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
            >
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">
              Valor diferencial
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Tecnología con criterio empresarial.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-300">
              Vantaje AI combina automatización, inteligencia artificial y visión estratégica para convertir
              la tecnología en una ventaja competitiva concreta, medible y sostenible.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Reducción de costos operativos",
              "Mayor velocidad en procesos críticos",
              "Escalabilidad sin depender de tareas manuales",
              "Mejor experiencia para clientes y equipos",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950 p-8 shadow-2xl shadow-cyan-950/30 md:p-12">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Contacto</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Agenda un diagnóstico para tu empresa.
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-slate-300">
                Cuéntanos qué procesos deseas optimizar y te mostraremos cómo la inteligencia artificial
                puede convertirse en una herramienta estratégica para tu operación.
              </p>
            </div>
            <form className="grid gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <input
                className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none placeholder:text-slate-500"
                placeholder="Nombre"
              />
              <input
                className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none placeholder:text-slate-500"
                placeholder="Correo electrónico"
                type="email"
              />
              <input
                className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none placeholder:text-slate-500"
                placeholder="Empresa"
              />
              <textarea
                className="min-h-[120px] rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none placeholder:text-slate-500"
                placeholder="Cuéntanos brevemente tu necesidad"
              />
              <button className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90">
                Enviar solicitud
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}