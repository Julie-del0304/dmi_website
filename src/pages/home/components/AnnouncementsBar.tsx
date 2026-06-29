import { useState, useEffect, useRef } from 'react';
import { supabase } from '../../../lib/supabase';

interface Announcement {
  id: string;
  title?: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  date: string;
  is_active: boolean;
}

export default function AnnouncementsBar() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    
    const loadActiveAnnouncements = async () => {
      try {
        const { data } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true, nullsFirst: false })
          .order('created_at', { ascending: false })
          .limit(10); // Reasonable limit

        if (mounted) {
          setAnnouncements(data || []);
          
          // Set CSS var for navbar/body offset
          if (tickerRef.current) {
            const height = tickerRef.current.offsetHeight;
            document.documentElement.style.setProperty('--ticker-height', `${height}px`);
          }
        }
      } catch (error) {
        console.error('Failed to load announcements:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadActiveAnnouncements();

    return () => {
      mounted = false;
      document.documentElement.style.setProperty('--ticker-height', '0px');
    };
  }, []);

  useEffect(() => {
    // Update ticker height on announcements change
    if (tickerRef.current) {
      const height = tickerRef.current.offsetHeight;
      document.documentElement.style.setProperty('--ticker-height', `${height}px`);
    }
  }, [announcements.length]);

  if (loading || announcements.length === 0) return null;

  const typeClass = (type: Announcement['type']) => {
    switch (type) {
      case 'success': return 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100';
      case 'warning': return 'bg-amber-500/20 border-amber-400/50 text-amber-100';
      default: return 'bg-sky-500/20 border-sky-400/50 text-sky-100';
    }
  };

  return (
    <div ref={tickerRef} className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="h-[45px] flex items-center overflow-hidden relative">
        <div className="absolute inset-0 flex items-center bg-gradient-to-r from-slate-900/95 via-transparent to-slate-900/95 pointer-events-none">
          {/* Left gradient fade */}
          <div className="absolute left-0 w-24 h-full bg-gradient-to-r from-slate-900 via-slate-900/0 to-transparent z-10" />
          {/* Right gradient fade */}
          <div className="absolute right-0 w-24 h-full bg-gradient-to-l from-slate-900 via-slate-900/0 to-transparent z-10" />
        </div>

        {/* Marquee content - duplicate for seamless loop */}
        <div className="flex whitespace-nowrap animate-marquee [animation-duration:calc(var(--speed,25s))] px-8 py-2">
          {announcements.map(a => (
            <div key={a.id} className="flex items-center gap-3 mx-8 min-w-max">
              <div className="flex-shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                </svg>
              </div>
              {a.title && (
                <span className="font-semibold text-sm">{a.title}</span>
              )}
              <p className="text-xs font-medium max-w-[300px] leading-tight">{a.message}</p>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ml-2 ${typeClass(a.type)}`}>
                {a.type.charAt(0).toUpperCase() + a.type.slice(1)}
              </span>
              <span className="text-xs opacity-75 ml-2">• {new Date(a.date).toLocaleDateString() || 'Recent'}</span>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {announcements.map(a => (
            <div key={`dup-${a.id}`} className="flex items-center gap-3 mx-8 min-w-max">
              <div className="flex-shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                </svg>
              </div>
              {a.title && (
                <span className="font-semibold text-sm">{a.title}</span>
              )}
              <p className="text-xs font-medium max-w-[300px] leading-tight">{a.message}</p>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ml-2 ${typeClass(a.type)}`}>
                {a.type.charAt(0).toUpperCase() + a.type.slice(1)}
              </span>
              <span className="text-xs opacity-75 ml-2">• {new Date(a.date).toLocaleDateString() || 'Recent'}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Mobile: slower marquee */}
      <style>{`@media (max-width: 640px) {
        .animate-marquee { animation-duration: 35s !important; }
      }`}</style>
    </div>
  );
}
