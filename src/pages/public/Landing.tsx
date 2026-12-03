import { ArrowUpRight, Building2, CarFront, CalendarDays, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main className="min-h-screen bg-[#101520] text-[#f4f6fa]">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/15 py-5">
          <span className="flex items-center gap-2 font-semibold"><img src="/logo.png" alt="" className="h-9 w-9 rounded-lg" /> LB Business</span>
          <Link className="rounded-full border border-white/30 px-5 py-2 text-sm hover:bg-white/10" to="/login">Ingresar</Link>
        </header>
        <section className="grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl">Tu negocio, en un solo panel.</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">Gestioná el catálogo, los gastos y la agenda de tu inmobiliaria o concesionaria con LB Business.</p>
            <Link to="/login" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#ade5fa] px-6 py-3 font-semibold text-slate-950 hover:bg-white">Ingresar al panel <ArrowUpRight size={18} /></Link>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#ace5fb] via-[#c4d6ff] to-[#c4b1ed] p-5 sm:p-9">
            <div className="rounded-2xl bg-[#192232] p-6 shadow-xl">
              <span className="text-sm text-slate-300">Vista del panel · Ejemplo</span>
              <h2 className="mb-5 mt-2 text-2xl font-medium">Resumen del negocio</h2>
              <div className="flex items-center gap-4 border-t border-white/15 py-4"><Wallet className="text-sky-300" /><div><p className="text-sm text-slate-300">Gastos del mes</p><strong className="text-xl">$ 180.000</strong></div></div>
              <div className="flex items-center gap-4 border-t border-white/15 pt-4"><CalendarDays className="text-violet-300" /><div><p className="text-sm text-slate-300">Próximo evento</p><strong>Visita agendada · 16:00</strong></div></div>
            </div>
          </div>
        </section>
        <section aria-label="Funciones por rubro" className="grid gap-8 border-t border-white/15 py-10 sm:grid-cols-2">
          <article><Building2 className="mb-3 text-sky-300" /><h2 className="text-2xl font-semibold">Inmobiliarias</h2><p className="mt-2 max-w-md text-slate-300">Administrá tus propiedades y respondé las preguntas de Mercado Libre desde el panel.</p></article>
          <article><CarFront className="mb-3 text-violet-300" /><h2 className="text-2xl font-semibold">Concesionarias</h2><p className="mt-2 max-w-md text-slate-300">Cargá los vehículos con sus fotos y precios para mantener actualizado el catálogo de tu web.</p></article>
        </section>
      </div>
    </main>
  );
}
