import { useEffect, useMemo, useState } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { conferences, journals, patents, type ResearchRow } from '../researchData';

type GoogleCell = { v?: string | number | boolean | null; f?: string };
type GoogleRow = { c?: Array<GoogleCell | null> };
type GoogleResponse = {
  status: string;
  table?: { rows?: GoogleRow[] };
  errors?: Array<{ detailed_message?: string; message?: string }>;
};

type SheetConfig = {
  id: string;
  title: string;
  subtitle: string;
  sheetName: string;
  icon: string;
  accent: string;
  columns: readonly string[];
};

type PublicationSection = SheetConfig & { rows: string[][] };

const SHEET_ID = '1uRI6G2EReaQWU3YWGsrt5tYAEySNnbWdhC7rKWSXzcA';

const sheetConfigs = [
  {
    id: 'funded-projects',
    title: 'Funded Projects',
    subtitle: 'Grants received from Government and non-governmental agencies during June 2025 - March 2026.',
    sheetName: 'Funded Project',
    icon: 'ri-funds-line',
    accent: 'bg-violet-600',
    columns: ['Sl. No.', 'Research project / endowment', 'Principal investigator / co-investigator', 'Department', 'Year of award', 'Duration', 'Funding agency', 'Type']
  },
  {
    id: 'patents',
    title: 'Patents',
    subtitle: 'Filed, published, and granted patent details for June 2025 - March 2026.',
    sheetName: 'Patent ',
    icon: 'ri-lightbulb-flash-line',
    accent: 'bg-amber-500',
    columns: ['Sl. No.', 'Faculty', 'Status', 'Month & year', 'Patent number', 'Title of the invention', 'Department']
  },
  {
    id: 'journals',
    title: 'Journal Publications',
    subtitle: 'Research papers published in national and international journals.',
    sheetName: 'Journal',
    icon: 'ri-article-line',
    accent: 'bg-sky-600',
    columns: ['Sl. No.', 'Title of paper', 'Authors', 'Department', 'Journal', 'Publication year', 'ISSN', 'Journal / recognition link', 'Article / paper link', 'Indexing', 'Impact factor', 'Additional link']
  },
  {
    id: 'conferences',
    title: 'Conference Papers, Books & Chapters',
    subtitle: 'Books, book chapters, and conference proceedings published during the academic year.',
    sheetName: 'Conference - bookbook chapter ',
    icon: 'ri-presentation-line',
    accent: 'bg-emerald-600',
    columns: ['Sl. No.', 'Teacher', 'Book / chapter title', 'Paper title', 'Proceedings title', 'Conference', 'Level', 'Publication year', 'ISBN', 'Affiliating institute', 'Publisher', 'Link']
  },
  {
    id: 'remuneration',
    title: 'Research Policy Remuneration',
    subtitle: 'Remuneration details mapped from the DFT Research Policy sheet.',
    sheetName: 'Remuneration',
    icon: 'ri-money-rupee-circle-line',
    accent: 'bg-rose-600',
    columns: ['Sl. No.', 'Principal investigator', 'Co-investigator', 'Amount sanctioned', 'Funding agency', 'Amount as per DFT Research Policy']
  }
] as const satisfies readonly SheetConfig[];

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Research', path: '/research' },
  { label: 'Publications', path: '/research/publications' }
];

const formatCell = (cell?: GoogleCell | null) => String(cell?.f ?? cell?.v ?? '').replace(/\s+/g, ' ').trim();
const isUrl = (value: string) => /^https?:\/\//i.test(value.trim());

const compactRows = (rows: string[][]) => rows.filter((row) => row.some((cell) => cell.length > 0));

const uniqueRows = (rows: string[][]) => {
  const seen = new Set<string>();
  return rows.filter((row) => {
    const signature = JSON.stringify(row);
    if (seen.has(signature)) return false;
    seen.add(signature);
    return true;
  });
};

const objectRowsToTable = (rows: ResearchRow[], keys: string[]) =>
  rows.map((row) => keys.map((key) => row[key] ?? ''));

const fallbackRows: Record<string, string[][]> = {
  patents: uniqueRows(objectRowsToTable(patents, ['no', 'faculty', 'status', 'monthYear', 'patentNumber', 'title', 'department'])),
  journals: uniqueRows(objectRowsToTable(journals, ['no', 'title', 'authors', 'department', 'journal', 'year', 'issn', 'website', 'article', 'indexed', 'impact', 'recognition'])),
  conferences: uniqueRows(objectRowsToTable(conferences, ['no', 'teacher', 'book', 'paper', 'proceedings', 'conference', 'level', 'year', 'isbn', 'institute', 'publisher', 'link']))
};

const normalizeRows = (config: SheetConfig, response: GoogleResponse) => {
  const values = compactRows((response.table?.rows ?? []).map((row) => (row.c ?? []).map(formatCell)));

  if (config.id === 'funded-projects') {
    let serial = 0;
    return values
      .map((row) => {
        if (!row[0] && !row[1]) return null;
        serial += 1;
        return [String(serial), row[0] ?? '', row[1] ?? '', row[2] ?? '', row[3] ?? '', row[5] ?? '', row[6] ?? '', row[7] ?? ''];
      })
      .filter(Boolean) as string[][];
  }

  if (config.id === 'patents') {
    return uniqueRows(
      values
        .filter((row) => /^\d+$/.test(row[0] ?? ''))
        .map((row) => [row[0] ?? '', row[1] ?? '', row[2] ?? '', row[3] ?? '', row[4] ?? '', row[5] ?? '', row[6] ?? ''])
    );
  }

  if (config.id === 'journals') {
    return uniqueRows(
      values
        .filter((row) => /^\d+$/.test(row[0] ?? ''))
        .map((row) => [
          row[0] ?? '',
          row[1] ?? '',
          row[2] ?? '',
          row[3] ?? '',
          row[4] ?? '',
          row[5] ?? '',
          row[6] ?? '',
          row[7] ?? '',
          row[8] ?? '',
          row[9] ?? '',
          row[10] ?? '',
          row[11] ?? ''
        ])
    );
  }

  if (config.id === 'conferences') {
    return uniqueRows(
      values
        .filter((row) => /^\d+$/.test(row[0] ?? ''))
        .map((row) => [
          row[0] ?? '',
          row[1] ?? '',
          row[2] ?? '',
          row[3] ?? '',
          row[4] ?? '',
          row[5] ?? '',
          row[6] ?? '',
          row[7] ?? '',
          row[8] ?? '',
          row[9] ?? '',
          row[10] ?? '',
          row[11] ?? ''
        ])
    );
  }

  if (config.id === 'remuneration') {
    const headerIndex = values.findIndex((row) => row[0] === 'Sl:No');
    return (headerIndex >= 0 ? values.slice(headerIndex + 1) : values).filter((row) => /^\d+$/.test(row[0] ?? ''));
  }

  return values.filter((row) => /^\d+$/.test(row[0] ?? ''));
};

const loadSheet = (config: SheetConfig) =>
  new Promise<PublicationSection>((resolve, reject) => {
    const callbackName = `__dmiResearchSheet_${config.id.replace(/-/g, '_')}_${Date.now()}`;
    const globalWindow = window as typeof window & Record<string, (response: GoogleResponse) => void>;
    const script = document.createElement('script');
    const query = new URLSearchParams({
      tqx: `out:json;responseHandler:${callbackName}`,
      sheet: config.sheetName
    });

    globalWindow[callbackName] = (response: GoogleResponse) => {
      script.remove();
      delete globalWindow[callbackName];

      if (response.status !== 'ok') {
        if (fallbackRows[config.id]) {
          resolve({ ...config, rows: fallbackRows[config.id] });
          return;
        }
        reject(new Error(response.errors?.[0]?.detailed_message || response.errors?.[0]?.message || 'Unable to load publication data.'));
        return;
      }

      const rows = normalizeRows(config, response);
      resolve({ ...config, rows: fallbackRows[config.id] ?? rows });
    };

    script.onerror = () => {
      script.remove();
      delete globalWindow[callbackName];
      if (fallbackRows[config.id]) {
        resolve({ ...config, rows: fallbackRows[config.id] });
        return;
      }
      reject(new Error(`Unable to load ${config.title}.`));
    };

    script.src = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?${query.toString()}`;
    document.head.appendChild(script);
  });

function DataCell({ value }: { value: string }) {
  if (!value) return <span className="text-slate-400">-</span>;

  if (isUrl(value)) {
    return (
      <a href={value} target="_blank" rel="noreferrer" className="inline-flex max-w-[18rem] items-center gap-1 break-all font-medium text-violet-700 hover:text-violet-900">
        <span>{value}</span>
        <i className="ri-external-link-line shrink-0"></i>
      </a>
    );
  }

  return <span className="whitespace-pre-wrap break-words">{value}</span>;
}

export default function PublicationsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [sections, setSections] = useState<PublicationSection[]>([]);
  const [activeSection, setActiveSection] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.all(sheetConfigs.map(loadSheet))
      .then((latestSections) => {
        if (!cancelled) {
          setSections(latestSections);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load publication data.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredSections = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const visibleSections = activeSection === 'all' ? sections : sections.filter((section) => section.id === activeSection);

    if (!query) return visibleSections;

    return visibleSections.map((section) => ({
      ...section,
      rows: section.rows.filter((row) => row.join(' ').toLowerCase().includes(query))
    }));
  }, [activeSection, searchTerm, sections]);

  const totalRows = sections.reduce((sum, section) => sum + section.rows.length, 0);
  const visibleRows = filteredSections.reduce((sum, section) => sum + section.rows.length, 0);
  const journals = sections.find((section) => section.id === 'journals')?.rows.length ?? 0;
  const conferences = sections.find((section) => section.id === 'conferences')?.rows.length ?? 0;
  const patents = sections.find((section) => section.id === 'patents')?.rows.length ?? 0;

  const stats = [
    { label: 'Total Records', value: totalRows, icon: 'ri-database-2-line', color: 'from-violet-600 to-indigo-600' },
    { label: 'Journal Papers', value: journals, icon: 'ri-article-line', color: 'from-sky-600 to-blue-600' },
    { label: 'Conference / Chapters', value: conferences, icon: 'ri-presentation-line', color: 'from-emerald-600 to-teal-600' },
    { label: 'Patents', value: patents, icon: 'ri-lightbulb-flash-line', color: 'from-amber-500 to-orange-600' }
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
                <a href={crumb.path} className={`${index === breadcrumbs.length - 1 ? 'text-violet-600 font-semibold' : 'text-gray-600 hover:text-violet-600'} transition-colors duration-200`}>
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
              backgroundImage: 'url("https://image2url.com/r2/default/images/1775892601003-c18f5c70-9477-434a-8904-b32da98329d5.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6 ring-1 ring-white/20">
            <i className="ri-file-list-3-line text-5xl text-violet-200"></i>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Research Publications</h1>
          <p className="text-lg md:text-xl text-violet-100 max-w-3xl mx-auto leading-relaxed">
            Updated publication, patent, funded project, conference, book chapter, and remuneration records from the official Research &amp; Development sheet.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-5`}>
                  <i className={`${stat.icon} text-white text-2xl`}></i>
                </div>
                <div className="text-3xl font-bold text-slate-950">{loading ? '-' : stat.value}</div>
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
                <h2 className="text-2xl md:text-3xl font-bold text-slate-950">Publication Repository</h2>
                <p className="text-slate-600 mt-2">Showing {loading ? '-' : visibleRows} of {loading ? '-' : totalRows} records.</p>
              </div>
              <label className="relative w-full lg:max-w-md">
                <span className="sr-only">Search publication records</span>
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg"></i>
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search titles, authors, departments, links..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </label>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveSection('all')}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${activeSection === 'all' ? 'bg-violet-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'}`}
              >
                All Sections
              </button>
              {sections.map((section) => (
                <button
                  type="button"
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${activeSection === section.id ? 'bg-violet-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'}`}
                >
                  {section.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <i className="ri-loader-4-line text-4xl text-violet-600 animate-spin inline-block mb-4"></i>
              <p className="text-slate-700 font-medium">Loading the latest publication records...</p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
              <i className="ri-error-warning-line text-4xl text-rose-600"></i>
              <h3 className="text-xl font-bold text-rose-950 mt-4">Publication data could not be loaded</h3>
              <p className="text-rose-800 mt-2">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-10">
              {filteredSections.map((section) => (
                <div key={section.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${section.accent}`}>
                        <i className={`${section.icon} text-2xl text-white`}></i>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-950">{section.title}</h3>
                        <p className="text-sm text-slate-600 mt-1">{section.subtitle}</p>
                      </div>
                    </div>
                    <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                      {section.rows.length} records
                    </div>
                  </div>

                  {section.rows.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-white">
                          <tr>
                            {section.columns.map((column) => (
                              <th key={column} scope="col" className="whitespace-nowrap px-4 py-4 text-xs font-bold uppercase tracking-wide text-slate-600">
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {section.rows.map((row, rowIndex) => (
                            <tr key={`${section.id}-${rowIndex}`} className="align-top hover:bg-violet-50/40">
                              {section.columns.map((column, columnIndex) => (
                                <td key={`${column}-${columnIndex}`} className="max-w-sm px-4 py-4 text-slate-700">
                                  <DataCell value={row[columnIndex] ?? ''} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-10 text-center text-slate-600">No records match the current search in this section.</div>
                  )}
                </div>
              ))}

              {visibleRows === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                  <i className="ri-file-search-line text-4xl text-slate-400"></i>
                  <h3 className="text-xl font-bold text-slate-950 mt-4">No Matching Records</h3>
                  <p className="text-slate-600 mt-2">Clear the search or switch sections to view the full publication data.</p>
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
