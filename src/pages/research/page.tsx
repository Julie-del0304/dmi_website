import { useEffect, useState } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import ResearchTable from './ResearchTable';
import { grandRemunerationTotal, remunerationSections, researchSections, researchSummary } from './researchData';

export default function ResearchPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar scrolled={scrolled} layout="flow" />

      <main>
        <section className="bg-gradient-to-br from-slate-950 via-sky-950 to-violet-950 py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-8 flex items-center gap-2 text-sm text-sky-100/80">
              <a href="/" className="hover:text-white">Home</a>
              <i className="ri-arrow-right-s-line"></i>
              <span>Research</span>
            </nav>
            <div className="max-w-4xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-sky-100">
                <i className="ri-flask-line"></i>
                R & D 2025-2026
              </span>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Research & Development</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
                Updated research data from the current academic year, covering funded projects, patents, journal publications,
                conference papers, books, book chapters, and research policy remuneration.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {researchSummary.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${item.color}`}>
                  <i className={`${item.icon} text-2xl text-white`}></i>
                </div>
                <div className="text-2xl font-bold text-slate-950">{item.value}</div>
                <div className="mt-1 text-sm font-medium text-slate-500">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-12 px-4 pb-16 sm:px-6 lg:px-8">
          {researchSections.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-28">
              <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <span className="text-sm font-bold uppercase tracking-wider text-sky-700">{section.eyebrow}</span>
                  <h2 className="mt-2 text-3xl font-bold text-slate-950">{section.title}</h2>
                  <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{section.description}</p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <i className={`${section.icon} text-2xl`}></i>
                </div>
              </div>
              <ResearchTable columns={section.columns} rows={section.rows} accent={section.accent} />
            </article>
          ))}

          <article id="remuneration" className="scroll-mt-28">
            <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-amber-700">DFT Research Policy</span>
                <h2 className="mt-2 text-3xl font-bold text-slate-950">Research Remuneration</h2>
                <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
                  Remuneration mapped from the sheet across funded projects, impact-factor publications, journal/book chapter
                  records, and books. Grand total: <strong>{grandRemunerationTotal}</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-right">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Grand Total</div>
                <div className="text-2xl font-bold text-amber-900">{grandRemunerationTotal}</div>
              </div>
            </div>

            <div className="space-y-8">
              {remunerationSections.map((section) => (
                <div key={section.id}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">{section.title}</h3>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
                      Total: {section.total}
                    </span>
                  </div>
                  <ResearchTable columns={section.columns} rows={section.rows} accent="amber" />
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}
