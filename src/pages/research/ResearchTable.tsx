import type { ResearchColumn, ResearchRow } from './researchData';

const isExternalLink = (value: string) =>
  value.startsWith('http://') ||
  value.startsWith('https://') ||
  value.startsWith('10.') ||
  /^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(value);

const hrefFor = (value: string) => {
  if (value.startsWith('10.')) return `https://doi.org/${value}`;
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  return `https://${value}`;
};

interface ResearchTableProps {
  columns: ResearchColumn[];
  rows: ResearchRow[];
  accent?: string;
}

const accentClasses: Record<string, { head: string; link: string }> = {
  emerald: { head: 'bg-emerald-700', link: 'text-emerald-700 hover:text-emerald-900' },
  rose: { head: 'bg-rose-700', link: 'text-rose-700 hover:text-rose-900' },
  violet: { head: 'bg-violet-700', link: 'text-violet-700 hover:text-violet-900' },
  sky: { head: 'bg-sky-700', link: 'text-sky-700 hover:text-sky-900' },
  amber: { head: 'bg-amber-700', link: 'text-amber-700 hover:text-amber-900' },
};

export default function ResearchTable({ columns, rows, accent = 'violet' }: ResearchTableProps) {
  const colors = accentClasses[accent] ?? accentClasses.violet;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className={`${colors.head} text-white`}>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className={`border-b border-slate-100 last:border-b-0 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                {columns.map((column) => {
                  const value = row[column.key]?.trim();
                  return (
                    <td key={column.key} className="min-w-36 px-4 py-3 align-top text-slate-700">
                      {value ? (
                        isExternalLink(value) ? (
                          <a
                            href={hrefFor(value)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex max-w-sm items-center gap-1 break-words font-medium ${colors.link}`}
                          >
                            View link
                            <i className="ri-external-link-line text-base"></i>
                          </a>
                        ) : (
                          <span className="whitespace-pre-line">{value}</span>
                        )
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
