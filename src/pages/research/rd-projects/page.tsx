import { useEffect, useState } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import ResearchTable from '../ResearchTable';
import { fundedProjects } from '../researchData';

export default function ResearchRdProjectsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalFunding = fundedProjects
    .reduce((sum, project) => sum + Number(project.amount || 0), 0)
    .toFixed(3)
    .replace(/\.?0+$/, '');

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar scrolled={scrolled} layout="flow" />
      <main>
        <section className="bg-gradient-to-r from-emerald-800 to-teal-600 px-8 py-14 text-white">
          <div className="mx-auto max-w-7xl">
            <nav className="mb-2 text-sm text-emerald-100">
              <a href="/" className="hover:text-white">Home</a><span className="mx-2">/</span>
              <a href="/research" className="hover:text-white">Research</a><span className="mx-2">/</span>
              <span className="font-medium text-white">R&amp;D Projects</span>
            </nav>
            <h1 className="text-4xl font-bold">R&amp;D Projects</h1>
            <p className="mt-2 max-w-3xl text-emerald-50">
              Funded research projects and endowments for the academic year June 2025 - March 2026.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-6 sm:grid-cols-3">
            {[
              { value: fundedProjects.length.toString(), label: 'Funded Projects', icon: 'ri-flask-line', color: 'bg-emerald-100 text-emerald-700' },
              { value: `${totalFunding} Lakhs`, label: 'Total Sanctioned', icon: 'ri-money-rupee-circle-line', color: 'bg-sky-100 text-sky-700' },
              { value: 'Government', label: 'Funding Type', icon: 'ri-government-line', color: 'bg-violet-100 text-violet-700' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${stat.color}`}>
                  <i className={`${stat.icon} text-2xl`}></i>
                </div>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <ResearchTable
            accent="emerald"
            rows={fundedProjects}
            columns={[
              { key: 'project', label: 'Research project / endowment' },
              { key: 'investigator', label: 'Principal Investigator / Co-investigator' },
              { key: 'department', label: 'Department' },
              { key: 'year', label: 'Year of Award' },
              { key: 'amount', label: 'Amount (Lakhs)' },
              { key: 'duration', label: 'Duration' },
              { key: 'agency', label: 'Funding Agency' },
              { key: 'type', label: 'Type' },
            ]}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
