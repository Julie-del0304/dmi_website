import { useEffect, useRef, useState } from 'react';
import { newsEventService, placementSlideService } from '../../../services/newsEventsService';

interface NewsEvent {
  id: string;
  title: string;
  date: string;
  image_url?: string;
  description?: string;
  tag?: string;
  display_order: number;
}

interface PlacementSlide {
  id: string;
  name?: string;
  branch?: string;
  company?: string;
  title?: string;
  date?: string;
  image_url: string;
  description?: string;
  tag?: string;
  display_order: number;
}

const YOUTUBE_VIDEO_EMBED = 'https://www.youtube.com/embed/EgGZ5kkRn1E';
const YOUTUBE_CHANNEL = 'https://youtube.com/@dmieckk?si=tE035utgahjeYZno';

const MARQUEE_ITEMS = [
  'College reopen on 01 July 2026',
  'Admission started for A.Y 2026-2027',
  'DMI become NPTEL local chapter',
  'DMI Inaugurated pre-incubation centre',
];

export default function NewsEvents() {
  const [events, setEvents]                       = useState<NewsEvent[]>([]);
  const [eventsLoading, setEventsLoading]         = useState(true);
  const [placements, setPlacements]               = useState<PlacementSlide[]>([]);
  const [placementsLoading, setPlacementsLoading] = useState(true);

  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef  = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number>(0);
  const posRef    = useRef(0);

  useEffect(() => {
    (async () => {
      setEventsLoading(true);
      try { setEvents(await newsEventService.getAll()); }
      catch (e) { console.error(e); }
      finally { setEventsLoading(false); }
    })();
    (async () => {
      setPlacementsLoading(true);
      try { setPlacements(await placementSlideService.getAll()); }
      catch (e) { console.error(e); }
      finally { setPlacementsLoading(false); }
    })();
  }, []);

  useEffect(() => {
    const win    = windowRef.current;
    const track  = trackRef.current;
    if (!win || !track) return;

    const winH   = win.offsetHeight;
    const trackH = track.scrollHeight;
    posRef.current = -winH;

    const animate = () => {
      posRef.current += 0.5;
      track.style.transform = `translateY(${-posRef.current}px)`;
      if (posRef.current >= trackH) posRef.current = -winH;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section id="news-events" style={{ background: '#f8fafc', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        @media (max-width: 768px) {
          .ne-layout    { flex-direction: column !important; }
          .ne-video-col { width: 100% !important; }
          .ne-info-col  { width: 100% !important; }
        }
      `}</style>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 20px' }}>

        {/* Header */}
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <p style={{ color: '#2563eb', fontWeight: 700, fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>Stay Updated</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.1 }}>News &amp; Events</h2>
          <div style={{ width: 48, height: 4, background: '#2563eb', borderRadius: 2, margin: '10px auto 0' }} />
        </div>

        <div className="ne-layout" style={{ display: 'flex', gap: 24, alignItems: 'stretch' }}>

          {/* LEFT — YouTube Video */}
          <div className="ne-video-col" style={{
            width: '50%',
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: 20,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              padding: '14px 18px',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff0000', flexShrink: 0 }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>DMI - Shaping Future Engineers</span>
            </div>
            <div style={{ flex: 1, position: 'relative', minHeight: 480 }}>
              <iframe
                src={YOUTUBE_VIDEO_EMBED}
                title="DMI EC Latest Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>

          {/* RIGHT — Scrolling Announcements */}
          <div className="ne-info-col" style={{
            width: '50%',
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: 20,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            minHeight: 480,
          }}>
            {/* Header */}
            <div style={{
              padding: '12px 18px',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex', alignItems: 'center', gap: 8,
              flexShrink: 0,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2563eb', flexShrink: 0 }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Announcements</span>
            </div>

            {/* Scroll window */}
            <div
              ref={windowRef}
              style={{
                flex: 1,
                overflow: 'hidden',
                position: 'relative',
                background: '#c2eef0',
              }}
            >
              <div ref={trackRef} style={{ willChange: 'transform' }}>
                {MARQUEE_ITEMS.map((text, i) => (
                  <div key={i} style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid #a8e0e3',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14,
                  }}>
                    <span style={{
                      width: 9, height: 9,
                      borderRadius: '50%',
                      background: '#2563eb',
                      flexShrink: 0,
                      marginTop: 9,
                    }} />
                    <span style={{
                      color: '#1e293b',
                      fontSize: 22,
                      fontWeight: 600,
                      lineHeight: 1.6,
                    }}>
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}