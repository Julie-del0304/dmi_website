import { useEffect, useRef, useState } from 'react';

export default function NationalAchievers() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLevel, setActiveLevel] = useState<string | null>(null);
  const [displayedLevel, setDisplayedLevel] = useState<string | null>(null);
  const [tablePhase, setTablePhase] = useState<'idle' | 'open' | 'close' | 'switch-out' | 'switch-in'>('idle');
  const [ripples, setRipples] = useState<{ key: string; id: number; x: number; y: number }[]>([]);

  const sectionRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => setIsVisible(e.isIntersecting)),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  const levels = [
    { label: 'State Level', key: 'state', icon: 'ri-map-pin-2-line' },
    { label: 'National Level', key: 'national', icon: 'ri-flag-line' },
    { label: 'International Level', key: 'international', icon: 'ri-earth-line' },
  ];

  const clear = () => { if (timerRef.current) clearTimeout(timerRef.current); };

  // Scroll to table top with navbar offset
  const scrollToTable = (delayMs = 300) => {
    setTimeout(() => {
      if (!tableRef.current) return;
      const top = tableRef.current.getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top, behavior: 'smooth' });
    }, delayMs);
  };

  const handleButtonClick = (key: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((p) => [...p, { key, id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((p) => p.filter((r) => r.id !== id)), 700);
    clear();

    if (activeLevel === key) {
      // CLOSE — no scroll
      setTablePhase('close');
      timerRef.current = setTimeout(() => {
        setActiveLevel(null);
        setDisplayedLevel(null);
        setTablePhase('idle');
      }, 420);

    } else if (!activeLevel) {
      // OPEN FRESH — render table first, then scroll to it
      setActiveLevel(key);
      setDisplayedLevel(key);
      setTablePhase('open');
      timerRef.current = setTimeout(() => setTablePhase('idle'), 480);
      scrollToTable(120); // wait for table to render then scroll

    } else {
      // SWITCH — scroll to table after switch animation
      setActiveLevel(key);
      setTablePhase('switch-out');
      timerRef.current = setTimeout(() => {
        setDisplayedLevel(key);
        setTablePhase('switch-in');
        timerRef.current = setTimeout(() => setTablePhase('idle'), 380);
      }, 280);
      scrollToTable(100);
    }
  };

  const tableVisible = tablePhase !== 'idle' || activeLevel !== null;

  const tableAnimStyle = (): React.CSSProperties => {
    switch (tablePhase) {
      case 'open': return { animation: 'tbl-open     0.46s cubic-bezier(0.16,1,0.3,1) forwards' };
      case 'close': return { animation: 'tbl-close    0.38s cubic-bezier(0.4,0,0.6,1)  forwards' };
      case 'switch-out': return { animation: 'tbl-fade-out 0.25s ease-in                    forwards' };
      case 'switch-in': return { animation: 'tbl-fade-in  0.36s cubic-bezier(0.16,1,0.3,1) forwards' };
      default: return {};
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <style>{`
        @keyframes ripple     { to { transform:scale(4); opacity:0; } }
        @keyframes pulse-ring {
          0%  { box-shadow:0 0 0 0    rgba(147,51,234,.45); }
          70% { box-shadow:0 0 0 10px rgba(147,51,234,0);   }
          100%{ box-shadow:0 0 0 0    rgba(147,51,234,0);   }
        }
        @keyframes tbl-open     { from{opacity:0;transform:translateY(-20px);} to{opacity:1;transform:translateY(0);} }
        @keyframes tbl-close    { from{opacity:1;transform:translateY(0);}     to{opacity:0;transform:translateY(-14px);} }
        @keyframes tbl-fade-out { from{opacity:1;transform:translateX(0);}     to{opacity:0;transform:translateX(-12px);} }
        @keyframes tbl-fade-in  { from{opacity:0;transform:translateX(16px);}  to{opacity:1;transform:translateX(0);} }
        @keyframes col-in   { from{opacity:0;transform:translateY(6px);}  to{opacity:1;transform:translateY(0);} }
        @keyframes hdr-slide{ from{opacity:0;transform:translateY(-8px);} to{opacity:1;transform:translateY(0);} }
        @keyframes row-enter{ from{opacity:0;transform:translateY(8px);}  to{opacity:1;transform:translateY(0);} }

        .level-btn {
          position:relative; overflow:hidden;
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .level-btn:hover  { transform:translateY(-2px); }
        .level-btn.active {
          animation: pulse-ring .55s ease-out;
          transform: translateY(-2px) scale(1.05);
        }
        .ripple-span {
          position:absolute; border-radius:50%;
          width:80px; height:80px; margin:-40px 0 0 -40px;
          background:rgba(255,255,255,.42);
          animation:ripple .7s linear; pointer-events:none;
        }
        .tbl-wrap  { transform-origin:top center; will-change:opacity,transform; }
        .hdr-anim  { animation: hdr-slide 0.3s ease forwards; }
        .col-anim  { animation: col-in    0.3s ease forwards; }
        .row-anim  { animation: row-enter 0.35s ease forwards; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Student Excellence</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            <strong>DMI: Shaping National Achievers</strong>
          </h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto mt-6" />
        </div>

        <div
          className={`bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-xl overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="grid lg:grid-cols-2 gap-0">

            <div className="relative h-96 lg:h-auto w-full">
              <img
                src="https://www.image2url.com/r2/default/images/1776439856960-a07fc5c8-a72c-472b-ae14-dc1f7dfdeb59.jpeg"
                alt="DMI Students"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-transparent" />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-trophy-line text-white text-3xl" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
                Empowering Students to Excel Nationally
              </h3>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                At <strong>DMI Engineering College</strong>, our students actively participate in competitions at{' '}
                <strong>state, national, and international levels</strong>. The institution provides{' '}
                <strong>financial assistance</strong> to foster a culture of excellence.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: 'ri-medal-line', val: '50+', label: 'Competitions Annually' },
                  { icon: 'ri-award-line', val: '100+', label: 'Awards Won' },
                ].map((c) => (
                  <div key={c.label} className="bg-white rounded-lg p-4 shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                      <i className={`${c.icon} text-purple-600 text-2xl`} />
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mb-1">{c.val}</div>
                    <div className="text-slate-600 text-sm">{c.label}</div>
                  </div>
                ))}
              </div>

              {/* Level Buttons — show only when table is NOT visible */}
              {!tableVisible && (
                <div className="flex flex-wrap gap-3">
                  {levels.map((lv) => {
                    const isActive = activeLevel === lv.key;
                    return (
                      <button
                        key={lv.key}
                        onClick={(e) => handleButtonClick(lv.key, e)}
                        className={`level-btn px-5 py-2.5 rounded-full text-sm font-semibold border-2 flex items-center gap-2 cursor-pointer
                          ${isActive
                            ? 'active bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-200'
                            : 'bg-white text-purple-700 border-purple-300 hover:border-purple-500 hover:bg-purple-50'
                          }`}
                      >
                        <i className={`${lv.icon} text-base`} />
                        {lv.label}
                        <i className={`ri-arrow-down-s-line text-base transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
                        {ripples.filter((r) => r.key === lv.key).map((r) => (
                          <span key={r.id} className="ripple-span" style={{ left: r.x, top: r.y }} />
                        ))}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Table — ref இங்க, scroll இங்க வரும் */}
          {tableVisible && (
            <div ref={tableRef} className="px-8 md:px-12 pb-10 pt-2">
              {/* Level Buttons above table to remain visible */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {levels.map((lv) => {
                  const isActive = activeLevel === lv.key;
                  return (
                    <button
                      key={lv.key}
                      onClick={(e) => handleButtonClick(lv.key, e)}
                      className={`level-btn px-5 py-2.5 rounded-full text-sm font-semibold border-2 flex items-center gap-2 cursor-pointer
                        ${isActive
                          ? 'active bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-200'
                          : 'bg-white text-purple-700 border-purple-300 hover:border-purple-500 hover:bg-purple-50'
                        }`}
                    >
                      <i className={`${lv.icon} text-base`} />
                      {lv.label}
                      <i className={`ri-arrow-down-s-line text-base transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
                      {ripples.filter((r) => r.key === lv.key).map((r) => (
                        <span key={r.id} className="ripple-span" style={{ left: r.x, top: r.y }} />
                      ))}
                    </button>
                  );
                })}
              </div>

              <div
                className="tbl-wrap bg-white rounded-xl shadow-md overflow-hidden border border-purple-100"
                style={tableAnimStyle()}
              >
                <div key={displayedLevel} className="hdr-anim bg-gradient-to-r from-purple-700 to-purple-800 px-6 py-4 flex items-center gap-3">
                  <i className={`${levels.find((l) => l.key === displayedLevel)?.icon} text-white text-xl`} />
                  <h4 className="text-white font-bold text-lg tracking-wide">
                    {levels.find((l) => l.key === displayedLevel)?.label} Achievements
                  </h4>
                  <span className="ml-auto bg-white/20 text-white text-xs px-3 py-1 rounded-full font-medium">
                    0 Records
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-purple-50 border-b border-purple-100">
                      <tr>
                        {['S.No', 'Student Name', 'Department', 'Event / Competition', 'Achievement', 'Year'].map((col, i) => (
                          <th
                            key={col}
                            className="col-anim px-5 py-3 text-purple-800 font-semibold text-xs uppercase tracking-wider"
                            style={{ animationDelay: `${i * 40}ms` }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="row-anim" style={{ animationDelay: '180ms' }}>
                        <td colSpan={6} className="px-6 py-16 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
                              <i className="ri-inbox-2-line text-3xl text-purple-300" />
                            </div>
                            <p className="text-slate-500 font-medium">No records found</p>
                            <p className="text-slate-400 text-xs">
                              {levels.find((l) => l.key === displayedLevel)?.label} achievements will appear here
                            </p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}