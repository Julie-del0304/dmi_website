import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';

import { placementService } from '../../../services/placementService';
import type { PlacementRecord } from '../../../types/placement';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

// ─── Types ────────────────────────────────────────────────────────────────────
interface StudentRow {
  sno: number;
  regd_no: string;
  name: string;
  branch: string;
  company: string;
  semester?: string;
}

interface YearData {
  record: PlacementRecord;
  students: StudentRow[];
  fileName?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
// FIX: All color classes must be complete strings — dynamic `text-${color}-500`
// is purged by Tailwind at build time. Use a lookup map instead.
const PIE_COLORS = ['#0d9488', '#94a3b8', '#14b8a6', '#f59e0b'];

const BRANCH_COLORS: Record<string, string> = {
  CSE: '#0d9488',
  ECE: '#3b82f6',
  EEE: '#f59e0b',
  MECH: '#ef4444',
  CIVIL: '#8b5cf6',
  IT: '#14b8a6',
  AIDS: '#6366f1',
};

// FIX: Static icon-color map replaces dynamic `text-${color}-500` class
const ICON_COLOR_MAP: Record<string, string> = {
  teal: 'text-teal-500',
  emerald: 'text-emerald-500',
  amber: 'text-amber-500',
  cyan: 'text-cyan-500',
};



function parseStudentRows(rows: unknown[][]): StudentRow[] {
  if (!rows || rows.length < 2) return [];

  const header = rows[0].map((h) => String(h ?? '').toLowerCase().trim());

  // FIX: Guard against findIndex returning -1 by falling back to positional defaults
  const findCol = (tests: ((h: string) => boolean)[], fallback: number): number => {
    const idx = header.findIndex((h) => tests.some((t) => t(h)));
    return idx !== -1 ? idx : fallback;
  };

  const colIdx = {
    sno: findCol([(h) => h === 's.no' || h === 'sno' || h === 's no'], 0),
    regd: findCol([(h) => h.includes('regd') || h.includes('reg no')], 1),
    name: findCol([(h) => h.includes('name')], 2),
    branch: findCol([(h) => h.includes('branch') || h.includes('dept')], 3),
    company: findCol([(h) => h.includes('company') || h.includes('firm')], 4),
    semester: findCol([(h) => h.includes('semester') || h.includes('sem')], -1),
  };

  return rows
    .slice(1)
    .filter((r) => Array.isArray(r) && r.some((c) => c !== '' && c !== null && c !== undefined))
    .map((r, i) => ({
      sno: Number((r as unknown[])[colIdx.sno]) || i + 1,
      regd_no: String((r as unknown[])[colIdx.regd] ?? ''),
      name: String((r as unknown[])[colIdx.name] ?? ''),
      branch: String((r as unknown[])[colIdx.branch] ?? '').toUpperCase().trim(),
      company: String((r as unknown[])[colIdx.company] ?? ''),
      semester: colIdx.semester !== -1 ? String((r as unknown[])[colIdx.semester] ?? '').toLowerCase().trim() : undefined,
    }));
}

function parseDelimitedRows(text: string): unknown[][] {
  return text
    .split(/\r?\n/)
    .map((line) => line.split(',').map((cell) => cell.trim()))
    .filter((row) => row.some((cell) => cell !== ''));
}

// ─── Branch breakdown ─────────────────────────────────────────────────────────
function getBranchBreakdown(students: StudentRow[]) {
  const map: Record<string, number> = {};
  students.forEach((s) => {
    if (s.branch) map[s.branch] = (map[s.branch] || 0) + 1;
  });
  return Object.entries(map).map(([branch, count]) => ({ branch, count }));
}

// ─── NAAC Criterion 5 Data ────────────────────────────────────────────────────
// ─── Placement Record 2025-26 Data Types ─────────────────────────────────────
interface PlacedStudent2025 {
  sno: number;
  regd_no: string;
  name: string;
  company: string;
}

interface PlacementDoc2025 {
  name: string;
  link: string;
}

interface PlacementSubset2025 {
  total: number;
  placed: number;
  highest: number;
  companies: number;
  docs: PlacementDoc2025[];
  students: PlacedStudent2025[];
}

const placement2025Data: Record<string, PlacementSubset2025> = {
  "odd_CSE": {
    total: 60, placed: 48, highest: 12.5, companies: 18,
    docs: [
      { name: "CSE Odd Sem Placed Student List 2025-26.pdf", link: "#" },
      { name: "CSE Placement Analysis Report.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622104001", name: "Abisha M", company: "ZOHO" },
      { sno: 2, regd_no: "950622104005", name: "Anish R", company: "TCS" },
      { sno: 3, regd_no: "950622104012", name: "Dinesh K", company: "Wipro" },
      { sno: 4, regd_no: "950622104020", name: "Kavitha S", company: "Infosys" }
    ]
  },
  "even_CSE": {
    total: 60, placed: 52, highest: 14.0, companies: 22,
    docs: [
      { name: "CSE Even Sem Student Selections.pdf", link: "#" },
      { name: "CSE Internship Offer Letters.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622104008", name: "Arun Kumar B", company: "Cognizant" },
      { sno: 2, regd_no: "950622104015", name: "Ganesh M", company: "Hexaware" },
      { sno: 3, regd_no: "950622104022", name: "Meera Nair", company: "Mindtree" }
    ]
  },
  "odd_ECE": {
    total: 55, placed: 42, highest: 8.0, companies: 14,
    docs: [
      { name: "ECE Odd Sem Selection Registry.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622106002", name: "Babu R", company: "TCS" },
      { sno: 2, regd_no: "950622106009", name: "Divya T", company: "CTS" }
    ]
  },
  "even_ECE": {
    total: 55, placed: 46, highest: 9.5, companies: 16,
    docs: [
      { name: "ECE Even Sem Selection Registry.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622106014", name: "Jeya Sudha V", company: "ZOHO" },
      { sno: 2, regd_no: "950622106023", name: "Pradeep M", company: "VVDN Technologies" }
    ]
  },
  "odd_EEE": {
    total: 45, placed: 31, highest: 7.2, companies: 10,
    docs: [
      { name: "EEE Odd Sem Placed Registry.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622105001", name: "Abilash A", company: "L&T" },
      { sno: 2, regd_no: "950622105008", name: "Hari Prasad B", company: "TCS" }
    ]
  },
  "even_EEE": {
    total: 45, placed: 35, highest: 8.5, companies: 12,
    docs: [
      { name: "EEE Even Sem Selected Students.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622105012", name: "Muthu Selvan K", company: "Tessolve" },
      { sno: 2, regd_no: "950622105021", name: "Ramya V", company: "Wipro" }
    ]
  },
  "odd_MECH": {
    total: 50, placed: 34, highest: 6.0, companies: 12,
    docs: [
      { name: "Mech Odd Sem Core Placements.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622114002", name: "Ajith Kumar M", company: "MRF" },
      { sno: 2, regd_no: "950622114010", name: "Karthik R", company: "TVS Motor" }
    ]
  },
  "even_MECH": {
    total: 50, placed: 38, highest: 6.5, companies: 15,
    docs: [
      { name: "Mech Even Sem Selection List.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622114018", name: "Naveen Raj P", company: "Caterpillar" },
      { sno: 2, regd_no: "950622114025", name: "Sanjay Kumar S", company: "Hyundai" }
    ]
  },
  "odd_IT": {
    total: 50, placed: 40, highest: 10.0, companies: 15,
    docs: [
      { name: "IT Odd Sem Selection Sheet.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622205003", name: "Archana S", company: "ZOHO" },
      { sno: 2, regd_no: "950622205011", name: "Manoj Kumar T", company: "TCS" }
    ]
  },
  "even_IT": {
    total: 50, placed: 44, highest: 12.0, companies: 18,
    docs: [
      { name: "IT Even Sem Placements List.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622205018", name: "Priyan M", company: "Hexaware" },
      { sno: 2, regd_no: "950622205029", name: "Vignesh S", company: "Capgemini" }
    ]
  },
  "odd_AIDS": {
    total: 40, placed: 32, highest: 11.0, companies: 12,
    docs: [
      { name: "AIDS Odd Sem Selected Students.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622243004", name: "Bala M", company: "TCS" },
      { sno: 2, regd_no: "950622243012", name: "Kishore Kumar K", company: "ZOHO" }
    ]
  },
  "even_AIDS": {
    total: 40, placed: 36, highest: 13.0, companies: 14,
    docs: [
      { name: "AIDS Even Sem Placements Registry.pdf", link: "#" }
    ],
    students: [
      { sno: 1, regd_no: "950622243019", name: "Pooja Devi S", company: "Infosys" },
      { sno: 2, regd_no: "950622243028", name: "Surya Prakash M", company: "Tiger Analytics" }
    ]
  }
};

const alumniData = [
  { sl: 1,  name: "Shyam Sundar",      contact: "8921227645", company: "Pinnacle Smart Technologies",  location: "Dubai"   },
  { sl: 2,  name: "Abijith C Marcus",  contact: "9789524564", company: "Avasoft",                      location: "Chennai" },
  { sl: 3,  name: "Chandren",          contact: "9363156825", company: "Infant Technology",             location: "Ngl"     },
  { sl: 4,  name: "Maher",             contact: "8637447153", company: "Vintorix Pvt. Ltd",             location: "Chennai" },
  { sl: 5,  name: "Godson",            contact: "9944082468", company: "CsapeStart",                    location: "Ngl"     },
  { sl: 6,  name: "Peter Walker",      contact: "9884616090", company: "Infosys",                       location: "TVM"     },
  { sl: 7,  name: "Rakesh",            contact: "8072538292", company: "QTechnology",                   location: "Chennai" },
  { sl: 8,  name: "Sanjay",            contact: "6381253082", company: "Fortura Tech",                  location: "Ngl"     },
  { sl: 9,  name: "Abilash",           contact: "6379645611", company: "USD Global",                    location: "TVM"     },
  { sl: 10, name: "Anish Prakash",     contact: "7539954552", company: "[24]7.ai",                      location: "—"       },
  { sl: 11, name: "Murugeason",        contact: "9003567360", company: "TechPark",                      location: "TVM"     },
  { sl: 12, name: "Pravin Raj",        contact: "9965668949", company: "Firstpos Retail Soft Solutions", location: "Kolkata" },
  { sl: 13, name: "Prince",            contact: "9976586939", company: "Thomsun Info Care",             location: "Kochi"   },
];

const alumniStyles: Record<string, React.CSSProperties> = {
  wrapper: {
    fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    maxWidth: '880px',
    margin: "0 auto",
    padding: "36px 20px",
    color: "#0f172a",
  },
  header: {
    marginBottom: '20px',
  },
  title: {
    fontSize: '22px',
    fontWeight: 700,
    color: "#0f172a",
    margin: 0,
    letterSpacing: "-0.3px",
  },
  subtitle: {
    fontSize: '13px',
    color: "#64748b",
    marginTop: '4px',
    marginBottom: 0,
  },
  tableWrapper: {
    border: "1px solid #e2e8f0",
    borderRadius: '10px',
    overflow: "hidden",
    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    tableLayout: "auto" as const,
    fontSize: '14px',
  },
  th: {
    background: "#e8f0fe",
    color: "#1e3a8a",
    fontWeight: 700,
    fontSize: '12px',
    textTransform: "uppercase" as const,
    letterSpacing: "0.07em",
    padding: "13px 16px",
    textAlign: "left" as const,
    whiteSpace: "nowrap" as const,
    borderBottom: "2px solid #bfdbfe",
  },
  row: {
    borderBottom: "1px solid #e2e8f0",
  },
  td: {
    padding: "13px 16px",
    fontSize: '14px',
    verticalAlign: "middle" as const,
    color: "#475569",
  },
  footer: {
    marginTop: '10px',
    fontSize: '12px',
    color: "#94a3b8",
    textAlign: "right" as const,
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function PlacementRecordsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [records, setRecords] = useState<PlacementRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [yearDataMap, setYearDataMap] = useState<Record<string, YearData>>({});
  const [activeYear, setActiveYear] = useState<string | null>(null);
  const [uploadingYear, setUploadingYear] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [expandedKI, setExpandedKI] = useState<string | null>(null);


  // Brochure & Enquiry State
  const [ctaVisible, setCtaVisible] = useState(true);
  const [showEnquireModal, setShowEnquireModal] = useState(false);
  const ctaRef = useRef<HTMLElement>(null);
  const [enquiryFormData, setEnquiryFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);
  const [enquirySubmitSuccess, setEnquirySubmitSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCtaVisible(true);
          }
        });
      },
      { threshold: 0.05 }
    );

    if (ctaRef.current) {
      observer.observe(ctaRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadBrochure = () => {
    window.open('https://drive.google.com/file/d/1Mf20haBXOWMFQCUBgyOsVkqmAm9w73AO/view?usp=sharing', '_blank', 'noopener,noreferrer');
  };

  const handleEnquireSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingEnquiry(true);

    try {
      const formBody = new URLSearchParams();
      formBody.append('name', enquiryFormData.name);
      formBody.append('email', enquiryFormData.email);
      formBody.append('phone', enquiryFormData.phone);
      formBody.append('program', enquiryFormData.program);
      formBody.append('message', enquiryFormData.message);

      const response = await fetch('', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      if (response.ok) {
        setEnquirySubmitSuccess(true);
        setEnquiryFormData({ name: '', email: '', phone: '', program: '', message: '' });
        setTimeout(() => {
          setShowEnquireModal(false);
          setEnquirySubmitSuccess(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmittingEnquiry(false);
    }
  };

  // FIX: Wrap in useCallback so ESLint exhaustive-deps is satisfied
  const loadRecords = useCallback(async () => {
    try {
      const data = await placementService.getPlacementRecords();
      setRecords(data);
      if (data.length > 0) {
        const initial: Record<string, YearData> = {};
       
        const loadStudentsPromises = data.map(async (r) => {
          const cleanYear = r.academic_year.replace(/\s+/g, '_');
          const jsonUrl = `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/storage/v1/object/public/page-documents/placements/students_${cleanYear}.json`;
          const csvUrl = `${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/storage/v1/object/public/page-documents/placements/students_${cleanYear}.csv`;
         
          let students: StudentRow[] = [];
          let fileName: string | undefined = undefined;
         
          try {
            // Try fetching JSON first
            const jsonRes = await fetch(jsonUrl);
            if (jsonRes.ok) {
              const list = await jsonRes.json();
              if (Array.isArray(list)) {
                students = list.map((s, index) => ({
                  sno: s.sno || index + 1,
                  regd_no: String(s.regd_no ?? ''),
                  name: String(s.name ?? ''),
                  branch: String(s.branch ?? '').toUpperCase().trim(),
                  company: String(s.company ?? ''),
                  semester: s.semester ? String(s.semester).toLowerCase().trim() : undefined,
                }));
                fileName = `students_${cleanYear}.json`;
              }
            } else {
              // Fallback to CSV
              const csvRes = await fetch(csvUrl);
              if (csvRes.ok) {
                const text = await csvRes.text();
                const rows = parseDelimitedRows(text);
                students = parseStudentRows(rows);
                fileName = `students_${cleanYear}.csv`;
              }
            }
          } catch (e) {
            console.warn(`No saved details found for ${r.academic_year}:`, e);
          }
         
          initial[r.academic_year] = { record: r, students, fileName };
        });
       
        await Promise.all(loadStudentsPromises);
        setYearDataMap(initial);
        setActiveYear(data[0].academic_year);
      }
    } catch (error) {
      console.error('Error loading placement records:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // ── CSV upload ────────────────────────────────────────────────────────────
  const handleFileUpload = (year: string, file: File) => {
    setUploadingYear(year);
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = (e.target?.result as string) || '';
        const rows = parseDelimitedRows(content);
        const students = parseStudentRows(rows);
        setYearDataMap((prev) => ({
          ...prev,
          [year]: { ...prev[year], students, fileName: file.name },
        }));
      } catch (err) {
        console.error('Error parsing CSV:', err);
      } finally {
        setUploadingYear(null);
      }
    };
    reader.readAsText(file);
  };

  // ── Chart data ────────────────────────────────────────────────────────────
  const allChartData = records.map((r) => ({
    year: r.academic_year,
    total: r.total_students,
    placed: r.placed_students,
    highest: r.highest_package,
    average: r.average_package,
    companies: r.companies_visited,
    percentage: +((r.placed_students / r.total_students) * 100).toFixed(1),
  }));

  const activeYD = activeYear ? yearDataMap[activeYear] : null;
  const activeRecord = activeYD?.record ?? null;
  const activePlacePct = activeRecord
    ? +((activeRecord.placed_students / activeRecord.total_students) * 100).toFixed(1)
    : 0;
  const activePie = activeRecord
    ? [
        { name: 'Placed', value: activeRecord.placed_students },
        { name: 'Not Placed', value: activeRecord.total_students - activeRecord.placed_students },
      ]
    : [];
  const activeBranch = activeYD ? getBranchBreakdown(activeYD.students) : [];

  // FIX: Typed as string | number — avoids implicit any on value
  const statCards: {
    label: string;
    value: string | number;
    sub: string;
    icon: string;
    colorKey: string;
  }[] = activeRecord
    ? [
        { label: 'Placement Rate', value: `${activePlacePct}%`, sub: activeRecord.academic_year, icon: 'ri-percent-line', colorKey: 'teal' },
        { label: 'Students Placed', value: activeRecord.placed_students, sub: `out of ${activeRecord.total_students}`, icon: 'ri-user-star-line', colorKey: 'emerald' },
        { label: 'Highest Package', value: `₹${activeRecord.highest_package}L`, sub: 'per annum', icon: 'ri-trophy-line', colorKey: 'amber' },
        { label: 'Companies Visited', value: activeRecord.companies_visited, sub: activeRecord.academic_year, icon: 'ri-building-2-line', colorKey: 'cyan' },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar scrolled={scrolled} />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-teal-600 transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line text-gray-400" />
            <Link to="/placement/cell" className="text-gray-500 hover:text-teal-600 transition-colors">Placement Cell</Link>
            <i className="ri-arrow-right-s-line text-gray-400" />
            <span className="text-gray-900 font-semibold">Placement Records</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white py-14">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Placement Records</h1>
          <p className="text-lg text-teal-100">Year-wise placement statistics, trends &amp; student details</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-gray-500">Loading placement records…</p>
          </div>
        ) : (
          <>
            {records.length > 0 && (
              <>
            {/* ══════════════════════════════════════════════
                SECTION 1 — OVERALL TRENDS
            ══════════════════════════════════════════════ */}
            <section className="mb-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="ri-line-chart-line text-teal-600" /> Overall Placement Trends
              </h2>

              <div className="grid lg:grid-cols-2 gap-6 mb-6">
                {/* Bar: total vs placed */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Students Placed — All Years</h3>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={allChartData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      {/* FIX: radius cast as tuple to satisfy Recharts prop type */}
                      <Bar dataKey="total" fill="#94a3b8" name="Total Students" radius={[6, 6, 0, 0] as [number, number, number, number]} />
                      <Bar dataKey="placed" fill="#0d9488" name="Placed Students" radius={[6, 6, 0, 0] as [number, number, number, number]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Line: packages */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Package Trend — All Years</h3>
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={allChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="highest" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} name="Highest (LPA)" />
                      <Line type="monotone" dataKey="average" stroke="#0d9488" strokeWidth={2.5} dot={{ r: 4 }} name="Average (LPA)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Placement % bar */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Placement Percentage — All Years</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={allChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} tick={{ fontSize: 11 }} />
                    {/* FIX: Recharts v2 Tooltip formatter signature: (value, name) => [label, name] */}
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, 'Placement %']}
                      contentStyle={{ borderRadius: 8, fontSize: 12 }}
                    />
                    <Bar dataKey="percentage" fill="#14b8a6" name="Placement %" radius={[6, 6, 0, 0] as [number, number, number, number]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* ══════════════════════════════════════════════
                SECTION 2 — YEAR-WISE SUMMARY TABLE
            ══════════════════════════════════════════════ */}
            <section className="mb-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="ri-table-line text-teal-600" /> Year-wise Summary
              </h2>
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-teal-600 text-white">
                      <tr>
                        {['Academic Year', 'Total Students', 'Placed', 'Placement %', 'Highest Pkg', 'Avg Pkg', 'Companies'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-sm font-semibold whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {records.map((r) => {
                        const pct = ((r.placed_students / r.total_students) * 100).toFixed(1);
                        return (
                          <tr key={r.id} className="hover:bg-teal-50 transition-colors">
                            <td className="px-5 py-3 text-sm font-semibold text-teal-700">{r.academic_year}</td>
                            <td className="px-5 py-3 text-sm text-gray-700">{r.total_students}</td>
                            <td className="px-5 py-3 text-sm text-gray-700">{r.placed_students}</td>
                            <td className="px-5 py-3">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-800">
                                {pct}%
                              </span>
                            </td>
                            <td className="px-5 py-3 text-sm text-gray-700">₹{r.highest_package}L</td>
                            <td className="px-5 py-3 text-sm text-gray-700">₹{r.average_package}L</td>
                            <td className="px-5 py-3 text-sm text-gray-700">{r.companies_visited}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* ══════════════════════════════════════════════
                SECTION 3 — YEAR-WISE DETAIL TABS
            ══════════════════════════════════════════════ */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="ri-bar-chart-grouped-line text-teal-600" /> Year-wise Detail &amp; Student Data
              </h2>

              {/* Tab bar */}
              <div className="flex flex-wrap gap-2 mb-6">
                {records.map((r) => (
                  <button
                    key={r.academic_year}
                    onClick={() => setActiveYear(r.academic_year)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                      activeYear === r.academic_year
                        ? 'bg-teal-600 text-white border-teal-600 shadow'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-teal-400 hover:text-teal-600'
                    }`}
                  >
                    {r.academic_year}
                    {/* FIX: Use nullish coalescing to avoid optional chaining crash */}
                    {(yearDataMap[r.academic_year]?.students.length ?? 0) > 0 && (
                      <span className="ml-1.5 bg-teal-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        {yearDataMap[r.academic_year].students.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* FIX: Guard both activeRecord AND activeYD before rendering */}
              {activeRecord && activeYD && (
                <div className="space-y-6">
                  {/* Stat cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {statCards.map(({ label, value, sub, icon, colorKey }) => (
                      <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm text-gray-500 font-medium">{label}</p>
                          {/* FIX: Static lookup — dynamic Tailwind classes are tree-shaken */}
                          <i className={`${icon} text-xl ${ICON_COLOR_MAP[colorKey] ?? 'text-gray-500'}`} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{value}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* Charts row */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    {/* Pie */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                      <h4 className="text-base font-semibold text-gray-900 mb-4">
                        Placement Distribution — {activeRecord.academic_year}
                      </h4>
                      <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                          <Pie
                            data={activePie}
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            dataKey="value"
                            label={({ name, percent }: { name: string; percent: number }) =>
                              `${name}: ${(percent * 100).toFixed(0)}%`
                            }
                          >
                            {activePie.map((_, i) => (
                              <Cell key={`pie-cell-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Branch breakdown — only after CSV upload */}
                    {activeBranch.length > 0 ? (
                      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                        <h4 className="text-base font-semibold text-gray-900 mb-4">
                          Branch-wise Placements — {activeRecord.academic_year}
                        </h4>
                        <ResponsiveContainer width="100%" height={240}>
                          <BarChart data={activeBranch}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="branch" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                            <Bar dataKey="count" name="Placed" radius={[6, 6, 0, 0] as [number, number, number, number]}>
                              {activeBranch.map((entry, i) => (
                                <Cell
                                  key={`branch-cell-${i}`}
                                  fill={BRANCH_COLORS[entry.branch] ?? PIE_COLORS[i % PIE_COLORS.length]}
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-6 flex flex-col items-center justify-center text-center shadow-sm">
                        <i className="ri-file-chart-line text-4xl text-gray-300 mb-2" />
                        <p className="text-gray-500 text-sm">
                          Upload the CSV file for <br />
                          <strong>{activeRecord.academic_year}</strong> to see branch-wise chart
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CSV Upload + Student Table */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                      <div>
                        <h4 className="text-base font-semibold text-gray-900">
                          {activeRecord.academic_year} — Student Placement Data
                        </h4>
                        {activeYD.fileName && (
                          <p className="text-xs text-teal-600 mt-0.5 flex items-center gap-1">
                            <i className="ri-file-3-line" /> {activeYD.fileName}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        {/* FIX: ref callback typed as HTMLInputElement | null (React 18 compatible) */}
                        <input
                          type="file"
                          accept=".csv,text/csv"
                          className="hidden"
                          ref={(el: HTMLInputElement | null) => {
                            if (activeYear) fileInputRefs.current[activeYear] = el;
                          }}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file && activeYear) handleFileUpload(activeYear, file);
                            e.target.value = '';
                          }}
                        />
                        <button
                          onClick={() => {
                            if (activeYear) fileInputRefs.current[activeYear]?.click();
                          }}
                          disabled={uploadingYear === activeYear}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-600 text-white text-sm font-semibold rounded-xl hover:bg-teal-700 disabled:opacity-60 transition-colors shadow-sm"
                        >
                          {uploadingYear === activeYear ? (
                            <><i className="ri-loader-4-line animate-spin" /> Processing…</>
                          ) : (
                            <><i className="ri-file-3-line" /> Upload CSV</>
                          )}
                        </button>
                        {activeYD.students.length > 0 && (
                          <span className="text-sm text-gray-500">{activeYD.students.length} students</span>
                        )}
                      </div>
                    </div>

                    {/* Student Table */}
                    {activeYD.students.length > 0 ? (
                      <div className="overflow-x-auto rounded-xl border border-gray-200">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-blue-600 text-white">
                              {['S.No', 'Regd. No', 'Name of the Student', 'Branch', 'Company Name'].map((h) => (
                                <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {activeYD.students.map((s, i) => (
                              <tr key={`student-${i}`} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="px-4 py-3 text-gray-600">{s.sno}</td>
                                <td className="px-4 py-3 font-mono text-gray-700">{s.regd_no}</td>
                                <td className="px-4 py-3 font-semibold text-gray-900">{s.name}</td>
                                <td className="px-4 py-3">
                                  <span
                                    className="px-2 py-0.5 rounded text-xs font-bold text-white"
                                    style={{ backgroundColor: BRANCH_COLORS[s.branch] ?? '#64748b' }}
                                  >
                                    {s.branch}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-gray-700">{s.company}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-200 rounded-xl py-12 flex flex-col items-center text-center">
                        <i className="ri-upload-cloud-2-line text-4xl text-gray-300 mb-3" />
                        <p className="text-gray-500 font-medium">No student data uploaded yet</p>
                        <p className="text-gray-400 text-sm mt-1">
                          Upload a CSV file with columns: S.No, Regd. No, Name, Branch, Company
                        </p>
                        <button
                          onClick={() => {
                            if (activeYear) fileInputRefs.current[activeYear]?.click();
                          }}
                          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 text-sm font-semibold rounded-lg hover:bg-teal-100 transition-colors border border-teal-200"
                        >
                          <i className="ri-file-3-line" /> Choose CSV File
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
            </>
            )}

            {/* ══════════════════════════════════════════════
                SECTION 4 — PLACEMENTS RECORD 2025-26
            ══════════════════════════════════════════════ */}
            <section className="mt-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="ri-award-line text-teal-600" /> Placements Record
              </h2>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all">
                  <button
                    onClick={() => setExpandedKI(expandedKI === '2025' ? null : '2025')}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 hover:bg-teal-50/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                        1.1
                      </span>
                     Students Ahievments
                    </span>
                    <i className={`ri-arrow-down-s-line text-2xl text-gray-500 transition-transform duration-300 ${expandedKI === '2025' ? 'rotate-180' : ''}`} />
                  </button>

                  {expandedKI === '2025' && (
                    <div className="border-t border-gray-100 p-6 bg-gray-50/50">

                      {/* Students Achievements Table */}
                      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        {/* Card Header */}
                        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                              <i className="ri-trophy-line text-violet-600 text-lg" />
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-gray-900">Students Achievements</h4>
                              <p className="text-xs text-gray-500 mt-0.5">Co-curricular &amp; extra-curricular program participation</p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 bg-white shadow-xs whitespace-nowrap">
                            19 records
                          </span>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 w-16">SL. NO.</th>
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">PROGRAM</th>
                                <th className="px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-violet-600">APPEARED</th>
                                <th className="px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-violet-600">CERTIFIED</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {[
                                { program: 'NPTEL', appeared: 36, certified: 15 },
                                { program: 'Value added course', appeared: 30, certified: 30 },
                                { program: 'Hackathon', appeared: 40, certified: 10 },
                                { program: 'Niral Thiruvizha 3.0', appeared: 70, certified: 7 },
                                { program: 'Niral Thiruvizha 2.0', appeared: 57, certified: 8 },
                                { program: 'Expert Talk-5', appeared: 172, certified: 172 },
                                { program: 'SoftSkill', appeared: 172, certified: 172 },
                                { program: 'Internship', appeared: 129, certified: 129 },
                                { program: 'IIT Participation, Delhi, Mumbai, Delhi', appeared: 15, certified: 15 },
                                { program: 'Consultancy Project', appeared: 8, certified: 8 },
                                { program: 'College Website Project', appeared: 10, certified: 10 },
                                { program: 'College ERP project', appeared: 6, certified: 6 },
                                { program: 'IISc Internship, Bangalore', appeared: 1, certified: 1 },
                                { program: 'National Research Competition', appeared: 1, certified: 1 },
                                { program: 'Startup', appeared: 4, certified: 10 },
                                { program: 'Symposium Participation', appeared: 25, certified: 96 },
                                { program: 'IEEE Students Chapter', appeared: 20, certified: 20 },
                                { program: 'IIT Chennai', appeared: 4, certified: 4 },
                                { program: 'Seminar / Workshop', appeared: 1, certified: 1 },
                              ].map((row, idx) => (
                                <tr
                                  key={row.program}
                                  className="hover:bg-violet-50/40 transition-colors"
                                >
                                  <td className="px-5 py-3 text-gray-400 font-medium">{idx + 1}</td>
                                  <td className="px-5 py-3 text-gray-800">{row.program}</td>
                                  <td className="px-5 py-3 text-center text-gray-700">{row.appeared}</td>
                                  <td className="px-5 py-3 text-center text-gray-700">{row.certified}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── 1.2 Programming Language Based Details ── */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all">
                  <button
                    onClick={() => setExpandedKI(expandedKI === 'lang' ? null : 'lang')}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 hover:bg-teal-50/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                        2.1
                      </span>
                      Programming Language Based Details
                    </span>
                    <i className={`ri-arrow-down-s-line text-2xl text-gray-500 transition-transform duration-300 ${expandedKI === 'lang' ? 'rotate-180' : ''}`} />
                  </button>

                  {expandedKI === 'lang' && (
                    <div className="border-t border-gray-100 p-6 bg-gray-50/50">
                      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        {/* Card Header */}
                        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                              <i className="ri-code-s-slash-line text-violet-600 text-lg" />
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-gray-900">Programming Language Based Details</h4>
                              <p className="text-xs text-gray-500 mt-0.5">Technology usage count across placed students</p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 bg-white shadow-xs whitespace-nowrap">
                            19 records
                          </span>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 w-16">SL. NO.</th>
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">TECHNOLOGY</th>
                                <th className="px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-violet-600">VALUE</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {[
                                { technology: 'HTML', value: 38 },
                                { technology: 'CSS & JS', value: 26 },
                                { technology: 'Node.js', value: 2 },
                                { technology: 'Python', value: 38 },
                                { technology: 'C', value: 26 },
                                { technology: 'C++', value: 14 },
                                { technology: 'Java', value: 39 },
                                { technology: 'MySQL', value: 6 },
                                { technology: 'React.js', value: 13 },
                                { technology: 'Express.js', value: 2 },
                                { technology: 'PostgreSQL', value: 1 },
                                { technology: 'MongoDB', value: 3 },
                                { technology: 'Spring Boot', value: 2 },
                                { technology: 'Node.js (alt)', value: 1 },
                                { technology: 'React Native', value: 2 },
                                { technology: 'S/W Testing', value: 14 },
                                { technology: 'Bootstrap', value: 1 },
                                { technology: 'Supabase', value: 1 },
                              ].map((row, idx) => (
                                <tr
                                  key={row.technology}
                                  className="hover:bg-violet-50/40 transition-colors"
                                >
                                  <td className="px-5 py-3 text-gray-400 font-medium">{idx + 1}</td>
                                  <td className="px-5 py-3 text-gray-800">{row.technology}</td>
                                  <td className="px-5 py-3 text-center text-gray-700">{row.value}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── 1.3 Value Added Course ── */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all">
                  <button
                    onClick={() => setExpandedKI(expandedKI === 'vac' ? null : 'vac')}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 hover:bg-teal-50/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                        3.1
                      </span>
                      Value Added Course
                    </span>
                    <i className={`ri-arrow-down-s-line text-2xl text-gray-500 transition-transform duration-300 ${expandedKI === 'vac' ? 'rotate-180' : ''}`} />
                  </button>

                  {expandedKI === 'vac' && (
                    <div className="border-t border-gray-100 p-6 bg-gray-50/50">
                      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        {/* Card Header */}
                        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                              <i className="ri-book-open-line text-violet-600 text-lg" />
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-gray-900">Value Added Course</h4>
                              <p className="text-xs text-gray-500 mt-0.5">Module-wise student participation data</p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 bg-white shadow-xs whitespace-nowrap">
                            8 records
                          </span>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 w-16">SL. NO.</th>
                                <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">VAC MODULE</th>
                                <th className="px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-violet-600">NO OF STUDENTS APPEARED</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {[
                                { module: 'Python and Web Basics', appeared: 30 },
                                { module: 'Django Framework', appeared: 30 },
                                { module: 'Database-SQL, Forms, ORM, CRUD', appeared: 30 },
                                { module: 'Machine Learning + Deep Learning', appeared: 30 },
                                { module: 'COMPUTER VISION', appeared: 30 },
                                { module: 'NLP (Natural Language Processing)', appeared: 30 },
                                { module: 'AI INTEGRATION IN DJANGO', appeared: 29 },
                                { module: 'FINAL PROJECT DEVELOPMENT', appeared: 30 },
                              ].map((row, idx) => (
                                <tr
                                  key={row.module}
                                  className="hover:bg-violet-50/40 transition-colors"
                                >
                                  <td className="px-5 py-3 text-gray-400 font-medium">{idx + 1}</td>
                                  <td className="px-5 py-3 text-gray-800">{row.module}</td>
                                  <td className="px-5 py-3 text-center text-gray-700">{row.appeared}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 4.1 Student Details */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all">
                  <button
                    onClick={() => setExpandedKI(expandedKI === 'student-details' ? null : 'student-details')}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 hover:bg-teal-50/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                        4.1
                      </span>
                      Student Details
                    </span>
                    <i className={`ri-arrow-down-s-line text-2xl text-gray-500 transition-transform duration-300 ${expandedKI === 'student-details' ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedKI === 'student-details' && (
                    <div className="border-t border-gray-100 p-6 bg-gray-50/50">
                      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                              <i className="ri-user-star-line text-violet-600 text-lg" />
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-gray-900">Student Details</h4>
                              <p className="text-xs text-gray-500 mt-0.5">Programming languages, certifications, courses &amp; projects</p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 bg-white shadow-xs whitespace-nowrap">
                            36 records
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 w-14">S.NO</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 whitespace-nowrap">NAME</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600 w-16">DEPT</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">PROGRAMMING LANGUAGES KNOWN</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">CERTIFICATION COMPLETED</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">COURSES COMPLETED</th>
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-violet-600">PROJECT TITLE</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {[
                                { sno: '18', name: 'SARAVANAN M',      dept: 'CSE', langs: 'C, C++, Java, React JS',                                          cert: 'Full Stack Development',                          courses: '',                                                    project: 'Hospital Management System' },
                                { sno: '19', name: 'SHANMUGAPRIYA',    dept: 'CSE', langs: 'C, Python, HTML, CSS, JS, React, Software Testing',                cert: 'Ignite for Entrepreneurs, Ignite Bootcamp',        courses: 'HTML/CSS/JS for Beginners, Fundamental of Data Science', project: '' },
                                { sno: '6',  name: 'VIBINSHA R R',     dept: 'CSE', langs: 'C, C++, HTML, Python, Full Stack Developer, Software Testing',      cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '5',  name: 'PRATHUSHA MOL',    dept: 'CSE', langs: 'C, C++, Java Front End, Python Fullstack, SW Testing',              cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '21', name: 'SRIDHANA M D',     dept: 'CSE', langs: '',                                                                 cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '26', name: 'SUKANYA M',        dept: 'CSE', langs: 'C, C++, Java Front End, Python Fullstack, SW Testing',              cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'SAHAYA RINISHA S', dept: 'CSE', langs: 'C, C++, Python Fullstack, HTML, Software',                          cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '32', name: 'VIGNESH SUTHAN',   dept: 'CSE', langs: 'C, C++, Python Fullstack, HTML, SW Testing (Basic)',                cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'PRINCY Y',         dept: 'CSE', langs: 'C, C++, Python, HTML, Java Front End, SW Testing (Basic)',           cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '33', name: 'VINDHIYA P S',     dept: 'CSE', langs: 'C, C++, Python, HTML, CSS',                                         cert: 'Full Stack Developer',                            courses: 'Full Stack Development',                              project: 'Railway Reservation System' },
                                { sno: '',   name: 'SATHISH R',        dept: 'CSE', langs: 'C, C++, HTML, CSS, Editing',                                        cert: 'Professional Editor',                             courses: '',                                                    project: 'Web Development' },
                                { sno: '',   name: 'SAJINA M',         dept: 'CSE', langs: 'C, Python, Java, HTML, CSS',                                        cert: 'VEE Development (IBM)',                           courses: 'VEP Development (IBM)',                                project: '' },
                                { sno: '17', name: 'SELINS',           dept: 'CSE', langs: 'C, Python, HTML, CSS',                                              cert: 'Web Developer',                                   courses: 'Web Development',                                     project: 'Personal Portfolio Website' },
                                { sno: '',   name: 'SUBASH CHANDRA',   dept: 'CSE', langs: 'C, Python, HTML, CSS, JavaScript',                                  cert: 'Front End Developer',                             courses: '',                                                    project: 'Front End Development' },
                                { sno: '1',  name: 'PACKIYARAJ V',     dept: 'CSE', langs: 'HTML, CSS, JS, Node.js, Python, React, SQL, Express',                cert: 'Full Stack Web Development',                      courses: 'Full Stack Web Development',                          project: 'Restaurant Dashboard' },
                                { sno: '24', name: 'SUDALESAN G',      dept: 'CSE', langs: 'HTML, CSS, JS, React Native, Java, SQL',                             cert: 'React Native, Full Stack Development',             courses: 'Mobile App Dev, Full Stack in JavaScript',            project: '' },
                                { sno: '8',  name: 'RANAVIN HAMEED',   dept: 'CSE', langs: 'Java, HTML',                                                         cert: 'Digital Marketing',                               courses: '',                                                    project: '' },
                                { sno: '',   name: 'ROJER RENIN V',    dept: 'CSE', langs: 'Java, HTML',                                                         cert: 'Digital Marketing',                               courses: '',                                                    project: '' },
                                { sno: '10', name: 'SABIN S',          dept: 'CSE', langs: 'Java, HTML',                                                         cert: 'Digital Marketing, UI/UX',                        courses: '',                                                    project: '' },
                                { sno: '22', name: 'SHRIYARSHINIR',    dept: 'CSE', langs: 'Java, Python, HTML, CSS, JS',                                        cert: 'Web Development',                                 courses: '',                                                    project: '' },
                                { sno: '',   name: 'ANISH J',          dept: 'CSE', langs: 'Java, React Native, HTML, CSS',                                      cert: 'UI/UX, React',                                    courses: 'ADPP',                                                project: 'Music App UI (Figma), Car Sales App (React Native)' },
                                { sno: '29', name: 'VARSHA S',         dept: 'CSE', langs: 'Java, JavaScript, HTML, CSS',                                        cert: 'Data Science, Ignite for Entrepreneurs',           courses: 'Ignite Bootcamp - Venture Idea Development',          project: '' },
                                { sno: '',   name: 'SAM DAVID JOE J',  dept: 'CSE', langs: 'Python',                                                             cert: 'Python',                                          courses: '',                                                    project: 'Smart Parking System' },
                                { sno: '28', name: 'THIKRISHA F',      dept: 'CSE', langs: 'Python, HTML, Java, CSS',                                            cert: 'Data Science with Python',                        courses: 'Data Science',                                        project: '' },
                                { sno: '',   name: 'VINSHY L',         dept: 'CSE', langs: 'Python, Java, HTML, Web Development',                                cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'POULSON DANIEL C', dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '3',  name: 'PRANESH G',        dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'PRATHEEP F',       dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '7',  name: 'PUVANESHYARAN',    dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '11', name: 'SACHIN PRADEEP',   dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '18', name: 'SHALU PRIYARS A',  dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'SHARMIR',          dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '25', name: 'SUGANTHY',         dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '27', name: 'SURIYA M',         dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '',   name: 'VASANTH S',        dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                                { sno: '36', name: 'HARISH T',         dept: 'CSE', langs: '',                                                                  cert: '',                                                courses: '',                                                    project: '' },
                              ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-violet-50/40 transition-colors">
                                  <td className="px-4 py-2.5 text-gray-400 font-medium text-center">{row.sno || <span className="text-gray-300 text-xs">—</span>}</td>
                                  <td className="px-4 py-2.5 text-gray-900 font-semibold whitespace-nowrap">{row.name}</td>
                                  <td className="px-4 py-2.5 text-center">
                                    <span className="px-2 py-0.5 rounded text-xs font-bold text-white bg-teal-600">{row.dept}</span>
                                  </td>
                                  <td className="px-4 py-2.5 text-gray-700">{row.langs || <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-400">N/A</span>}</td>
                                  <td className="px-4 py-2.5 text-gray-700">{row.cert || <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-400">N/A</span>}</td>
                                  <td className="px-4 py-2.5 text-gray-700">{row.courses || <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-400">N/A</span>}</td>
                                  <td className="px-4 py-2.5 text-gray-700">{row.project || <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-400">N/A</span>}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </section>

            {/* ══════════════════════════════════════════════
                SECTION 5 — ALUMNI CONTACT DIRECTORY
            ══════════════════════════════════════════════ */}
            <section className="mt-14">
              <div style={alumniStyles.wrapper} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                {/* Header */}
                <div style={alumniStyles.header} className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <div>
                    <h2 style={alumniStyles.title} className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <i className="ri-contacts-book-line text-teal-600" /> Alumni Contact Directory
                    </h2>
                    <p style={alumniStyles.subtitle} className="text-sm text-gray-500 mt-1">{alumniData.length} registered alumni</p>
                  </div>
                </div>

                {/* Table */}
                <div style={alumniStyles.tableWrapper} className="overflow-x-auto rounded-xl border border-gray-200">
                  <table style={alumniStyles.table} className="w-full text-sm">
                    <thead>
                      <tr>
                        <th style={{ ...alumniStyles.th, width: 70, textAlign: "center" }}>Sl. No</th>
                        <th style={{ ...alumniStyles.th, minWidth: 160 }}>Alumni Name</th>
                        <th style={{ ...alumniStyles.th, width: 160 }}>Contact Number</th>
                        <th style={{ ...alumniStyles.th }}>Working Company</th>
                        <th style={{ ...alumniStyles.th, width: 110 }}>Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alumniData.map((item, idx) => (
                        <tr
                          key={item.sl}
                          style={{
                            ...alumniStyles.row,
                            background: idx % 2 === 0 ? "#ffffff" : "#f8fafc",
                          }}
                        >
                          <td style={{ ...alumniStyles.td, textAlign: "center", color: "#64748b", fontWeight: 500 }}>
                            {item.sl}
                          </td>
                          <td style={{ ...alumniStyles.td, fontWeight: 600, color: "#0f172a" }}>
                            {item.name}
                          </td>
                          <td style={alumniStyles.td}>{item.contact}</td>
                          <td style={{ ...alumniStyles.td, color: "#334155" }}>{item.company}</td>
                          <td style={alumniStyles.td}>{item.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Footer */}
                <div style={alumniStyles.footer} className="text-xs text-gray-400 text-right mt-2">
                  Total: {alumniData.length} records
                </div>
              </div>
            </section>

            {/* CTA Block */}
            <section ref={ctaRef} className="mt-16">
              <div className={`bg-navy-900 rounded-2xl p-8 md:p-12 text-center transition-all duration-1000 delay-600 ${ctaVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <h3 className="text-3xl font-bold text-white mb-4">Placement Brochure 2026-27</h3>
                <p className="text-white/80 text-base mb-8 max-w-2xl mx-auto">
                  Transforming students into successful professionals through excellent placement opportunities
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleDownloadBrochure}
                    className="bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/30 whitespace-nowrap cursor-pointer"
                  >
                    Download Brochure
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      <Footer enquiryOpen={enquiryOpen} setEnquiryOpen={setEnquiryOpen} />

      {/* Enquire Now Modal */}
      {showEnquireModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto text-left">
            <div className="bg-gradient-to-r from-navy-700 to-navy-900 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">Enquire Now</h3>
                <button
                  onClick={() => setShowEnquireModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <p className="text-white/80 text-sm mt-2">Fill in your details and we'll get back to you soon</p>
            </div>

            <form id="dmi-enquiry-form" data-readdy-form onSubmit={handleEnquireSubmit} className="p-6 space-y-4 text-gray-800">
              {enquirySubmitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start">
                  <i className="ri-checkbox-circle-fill text-emerald-600 text-xl mr-3 flex-shrink-0"></i>
                  <div>
                    <h4 className="font-semibold text-emerald-900 mb-1">Success!</h4>
                    <p className="text-emerald-700 text-sm">Your enquiry has been submitted. We'll contact you soon.</p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={enquiryFormData.name}
                  onChange={(e) => setEnquiryFormData({ ...enquiryFormData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent text-sm"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={enquiryFormData.email}
                  onChange={(e) => setEnquiryFormData({ ...enquiryFormData, email: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent text-sm"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={enquiryFormData.phone}
                  onChange={(e) => setEnquiryFormData({ ...enquiryFormData, phone: e.target.value })}
                  required
                  pattern="[0-9]{10}"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent text-sm"
                  placeholder="10-digit mobile number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Program of Interest *</label>
                <select
                  name="program"
                  value={enquiryFormData.program}
                  onChange={(e) => setEnquiryFormData({ ...enquiryFormData, program: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent text-sm"
                >
                  <option value="">Select a program</option>
                  <option value="B.E. Computer Science">B.E. Computer Science and Engineering</option>
                  <option value="B.tech. Information Technology">B.tech. Information Technology</option>
                  <option value="B.E. Electronics & Communication">B.E. Electronics & Communication Engineering</option>
                  <option value="B.E. Electrical & Electronics">B.E. Electrical & Electronics Engineering</option>
                  <option value="B.E. Mechanical">B.E. Mechanical Engineering</option>
                  <option value="B.tech. AI & Data Science">B.tech. artificial intelligence & Data Science</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={enquiryFormData.message}
                  onChange={(e) => setEnquiryFormData({ ...enquiryFormData, message: e.target.value })}
                  rows={3}
                  maxLength={500}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent text-sm resize-none"
                  placeholder="Any specific questions or requirements..."
                ></textarea>
                <p className="text-xs text-slate-500 mt-1">{enquiryFormData.message.length}/500 characters</p>
              </div>

              <button
                type="submit"
                disabled={isSubmittingEnquiry}
                className="w-full bg-navy-700 text-white py-3 rounded-lg font-semibold hover:bg-navy-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                {isSubmittingEnquiry ? 'Submitting...':'Submit Enquiry'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

