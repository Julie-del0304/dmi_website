import { useEffect, useMemo, useState } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

type GoogleCell = {
  v?: string | number | boolean | null;
  f?: string;
};

type GoogleRow = {
  c?: Array<GoogleCell | null>;
};

type GoogleVisualizationResponse = {
  status: string;
  table?: {
    rows?: GoogleRow[];
  };
  errors?: Array<{ detailed_message?: string; message?: string }>;
};

type FundedProject = {
  serial: string;
  title: string;
  investigators: string;
  department: string;
  awardYear: string;
  duration: string;
  agency: string;
  type: string;
  isContinuation: boolean;
};

const SHEET_ID = '1uRI6G2EReaQWU3YWGsrt5tYAEySNnbWdhC7rKWSXzcA';
const FUNDED_PROJECT_SHEET = 'Funded Project';

const columns = [
  'Sl. No.',
  'Research project / endowment',
  'Principal investigator / co-investigator',
  'Department',
  'Year of award',
  'Duration',
  'Funding agency',
  'Type'
];

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Research', path: '/research' },
  { label: 'Funded Projects', path: '/research/funded-projects' }
];

const formatCell = (cell?: GoogleCell | null) => {
  if (!cell) return '';
  const value = cell.f ?? cell.v ?? '';
  return String(value).replace(/\s+/g, ' ').trim();
};

const normalizeProjects = (response: GoogleVisualizationResponse): FundedProject[] => {
  const rows = response.table?.rows ?? [];
  let serial = 0;

  return rows
    .map((row) => (row.c ?? []).map(formatCell))
    .filter((row) => row.some((cell) => cell.length > 0))
    .map((row) => {
      const hasProject = Boolean(row[0]);
      const hasInvestigator = Boolean(row[1]);

      if (!hasProject && !hasInvestigator) return null;

      serial += 1;

      return {
        serial: String(serial),
        title: row[0] ?? '',
        investigators: row[1] ?? '',
        department: row[2] ?? '',
        awardYear: row[3] ?? '',
        duration: row[5] ?? '',
        agency: row[6] ?? '',
        type: row[7] ?? '',
        isContinuation: !hasProject && hasInvestigator
      };
    })
    .filter(Boolean) as FundedProject[];
};

const loadFundedProjects = () =>
  new Promise<FundedProject[]>((resolve, reject) => {
    const callbackName = `__dmiFundedProjects_${Date.now()}`;
    const globalWindow = window as typeof window & Record<string, (response: GoogleVisualizationResponse) => void>;
    const script = document.createElement('script');
    const query = new URLSearchParams({
      tqx: `out:json;responseHandler:${callbackName}`,
      sheet: FUNDED_PROJECT_SHEET
    });

    globalWindow[callbackName] = (response: GoogleVisualizationResponse) => {
      script.remove();
      delete globalWindow[callbackName];

      if (response.status !== 'ok') {
        const message = response.errors?.[0]?.detailed_message || response.errors?.[0]?.message || 'Unable to load funded project data.';
        reject(new Error(message));
        return;
      }

      resolve(normalizeProjects(response));
    };

    script.onerror = () => {
      script.remove();
      delete globalWindow[callbackName];
      reject(new Error('Unable to load funded project data.'));
    };

    script.src = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?${query.toString()}`;
    document.head.appendChild(script);
  });

function EmptyValue() {
  return <span className="text-slate-400">-</span>;
}

function ProjectValue({ value }: { value: string }) {
  if (!value) return <EmptyValue />;
  return <span className="whitespace-pre-wrap break-words">{value}</span>;
}

export default function FundedProjectsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState<FundedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;

    loadFundedProjects()
      .then((latestProjects) => {
        if (!cancelled) {
          setProjects(latestProjects);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load funded project data.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const departments = useMemo(() => {
    const values = projects.map((project) => project.department).filter(Boolean);
    return ['All', ...Array.from(new Set(values))];
  }, [projects]);

  const types = useMemo(() => {
    const values = projects.map((project) => project.type).filter(Boolean);
    return ['All', ...Array.from(new Set(values))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return projects.filter((project) => {
      const departmentMatch = selectedDepartment === 'All' || project.department === selectedDepartment;
      const typeMatch = selectedType === 'All' || project.type === selectedType;
      const searchMatch = !normalizedSearch || Object.values(project).join(' ').toLowerCase().includes(normalizedSearch);
      return departmentMatch && typeMatch && searchMatch;
    });
  }, [projects, searchTerm, selectedDepartment, selectedType]);

  const primaryProjects = filteredProjects.filter((project) => !project.isContinuation);
  const agencies = new Set(projects.map((project) => project.agency).filter(Boolean));
  const governmentProjects = projects.filter((project) => project.type.toLowerCase().includes('government')).length;

  const stats = [
    { label: 'Project Records', value: loading ? '-' : projects.length, icon: 'ri-file-list-3-line', color: 'from-sky-600 to-blue-600' },
    { label: 'Funding Agencies', value: loading ? '-' : agencies.size, icon: 'ri-building-line', color: 'from-emerald-600 to-teal-600' },
    { label: 'Government Entries', value: loading ? '-' : governmentProjects, icon: 'ri-government-line', color: 'from-amber-500 to-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />

      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex flex-wrap items-center text-sm">
            {breadcrumbs.map((crumb, index) => (
              <div key={crumb.path} className="flex items-center">
                {index > 0 && <i className="ri-arrow-right-s-line text-gray-400 mx-2"></i>}
                <a
                  href={crumb.path}
                  className={`${index === breadcrumbs.length - 1 ? 'text-violet-600 font-semibold' : 'text-gray-600 hover:text-violet-600'} transition-colors duration-200`}
                >
                  {crumb.label}
                </a>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <section className="relative pt-32 pb-20 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url("https://image2url.com/r2/default/images/1775892548866-087db956-0762-4c26-baf1-ac928e2984c3.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6 ring-1 ring-white/20">
            <i className="ri-funds-line text-5xl text-violet-200"></i>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Funded Research Projects</h1>
          <p className="text-lg md:text-xl text-violet-100 max-w-3xl mx-auto leading-relaxed">
            Updated grants received from Government and non-governmental agencies for research projects and endowments during June 2025 - March 2026.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-5`}>
                  <i className={`${stat.icon} text-white text-2xl`}></i>
                </div>
                <div className="text-3xl font-bold text-slate-950">{stat.value}</div>
                <div className="text-sm font-medium text-slate-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-950">Project Repository</h2>
                <p className="text-slate-600 mt-2">Showing {loading ? '-' : filteredProjects.length} of {loading ? '-' : projects.length} records.</p>
              </div>
              <label className="relative w-full lg:max-w-md">
                <span className="sr-only">Search funded projects</span>
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg"></i>
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search projects, investigators, agencies..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </label>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Department</label>
                <div className="flex flex-wrap gap-2">
                  {departments.map((department) => (
                    <button
                      key={department}
                      type="button"
                      onClick={() => setSelectedDepartment(department)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${selectedDepartment === department ? 'bg-violet-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'}`}
                    >
                      {department}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Funding Type</label>
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${selectedType === type ? 'bg-violet-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <i className="ri-loader-4-line text-4xl text-violet-600 animate-spin inline-block mb-4"></i>
              <p className="text-slate-700 font-medium">Loading the latest funded project records...</p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
              <i className="ri-error-warning-line text-4xl text-rose-600"></i>
              <h3 className="text-xl font-bold text-rose-950 mt-4">Funded project data could not be loaded</h3>
              <p className="text-rose-800 mt-2">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-10">
              {primaryProjects.length > 0 && (
                <div className="grid lg:grid-cols-2 gap-6">
                  {primaryProjects.map((project) => (
                    <article key={`card-${project.serial}`} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                      <div className="mb-5 flex flex-wrap items-center gap-2">
                        {project.department && (
                          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">{project.department}</span>
                        )}
                        {project.type && (
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">{project.type}</span>
                        )}
                        {project.awardYear && (
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{project.awardYear}</span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold leading-snug text-slate-950">{project.title}</h3>

                      <div className="mt-5 grid gap-4 text-sm">
                        <div className="flex items-start gap-3">
                          <i className="ri-user-line mt-0.5 text-lg text-violet-600"></i>
                          <div>
                            <div className="font-semibold text-slate-900">Investigators</div>
                            <div className="mt-1 text-slate-600"><ProjectValue value={project.investigators} /></div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <i className="ri-building-line mt-0.5 text-lg text-violet-600"></i>
                          <div>
                            <div className="font-semibold text-slate-900">Funding Agency</div>
                            <div className="mt-1 text-slate-600"><ProjectValue value={project.agency} /></div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <i className="ri-calendar-line mt-0.5 text-lg text-violet-600"></i>
                          <div>
                            <div className="font-semibold text-slate-900">Duration</div>
                            <div className="mt-1 text-slate-600"><ProjectValue value={project.duration} /></div>
                          </div>
                        </div>
                      </div>

                    </article>
                  ))}
                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-950">Complete Funded Project Data</h3>
                    <p className="text-sm text-slate-600 mt-1">All rows from the Google Sheet are preserved below, including continuation rows for co-investigator details.</p>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                    {filteredProjects.length} records
                  </div>
                </div>

                {filteredProjects.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                      <thead className="bg-white">
                        <tr>
                          {columns.map((column) => (
                            <th key={column} scope="col" className="whitespace-nowrap px-4 py-4 text-xs font-bold uppercase tracking-wide text-slate-600">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredProjects.map((project) => (
                          <tr key={`row-${project.serial}`} className={`align-top hover:bg-violet-50/40 ${project.isContinuation ? 'bg-amber-50/40' : ''}`}>
                            <td className="px-4 py-4 font-semibold text-slate-700">{project.serial}</td>
                            <td className="max-w-md px-4 py-4 text-slate-700"><ProjectValue value={project.title} /></td>
                            <td className="max-w-xs px-4 py-4 text-slate-700"><ProjectValue value={project.investigators} /></td>
                            <td className="px-4 py-4 text-slate-700"><ProjectValue value={project.department} /></td>
                            <td className="px-4 py-4 text-slate-700"><ProjectValue value={project.awardYear} /></td>
                            <td className="px-4 py-4 text-slate-700"><ProjectValue value={project.duration} /></td>
                            <td className="max-w-xs px-4 py-4 text-slate-700"><ProjectValue value={project.agency} /></td>
                            <td className="px-4 py-4 text-slate-700"><ProjectValue value={project.type} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-10 text-center text-slate-600">No funded project records match the current filters.</div>
                )}
              </div>

              {filteredProjects.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                  <i className="ri-file-search-line text-4xl text-slate-400"></i>
                  <h3 className="text-xl font-bold text-slate-950 mt-4">No Matching Records</h3>
                  <p className="text-slate-600 mt-2">Clear the search or adjust the filters to view the full funded project data.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
