import { ImageResponse } from 'next/og';
export const runtime = 'edge';
export const size = { width: 1290, height: 2796 };
export const contentType = 'image/png';
export async function GET() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'linear-gradient(145deg, #0B2941 0%, #123B5D 56%, #0F6A59 100%)', color: '#FFFFFF' }}>
      <div style={{ position: 'absolute', width: 1100, height: 1100, borderRadius: 550, top: 250, right: -250, background: 'radial-gradient(circle, rgba(22,163,106,.34), rgba(22,163,106,0) 70%)' }} />
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: 450, bottom: 250, left: -300, background: 'radial-gradient(circle, rgba(245,158,11,.18), rgba(245,158,11,0) 70%)' }} />
      <div style={{ width: 650, height: 650, borderRadius: 150, background: '#DDF2E7', border: '4px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 92 }}>
        <svg width="440" height="440" viewBox="0 0 48 48" fill="none"><path d="M6 34c6-12 12-18 18-18s12 6 18 18" stroke="#123B5D" strokeWidth="3.2" strokeLinecap="round"/><path d="M10 34c5-9 10-13.5 14-13.5S33 25 38 34" stroke="#16A36A" strokeWidth="2.6" strokeLinecap="round"/><rect x="14.2" y="22" width="2.8" height="12" rx="1" fill="#123B5D"/><rect x="22.6" y="18" width="2.8" height="16" rx="1" fill="#16A36A"/><rect x="31" y="22" width="2.8" height="12" rx="1" fill="#F59E0B"/><path d="M15.6 20v-6m0 0-2.2 2.4m2.2-2.4 2.2 2.4" stroke="#123B5D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M24 16V9m0 0-2.2 2.4M24 9l2.2 2.4" stroke="#16A36A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M32.4 20v-6m0 0-2.2 2.4m2.2-2.4 2.2 2.4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <div style={{ display: 'flex', fontSize: 80, fontWeight: 800, letterSpacing: 1.5, marginBottom: 28 }}><span>GROWTH</span><span style={{ color: '#54D69A' }}>BRIDGE</span></div>
      <div style={{ fontSize: 38, color: '#D7E8E2' }}>Youth Skills. Digital Solutions.</div>
      <div style={{ fontSize: 38, color: '#D7E8E2', marginTop: 10 }}>Stronger Communities.</div>
      <div style={{ width: 160, height: 7, borderRadius: 4, background: '#F59E0B', marginTop: 90 }} />
    </div>, { ...size }
  );
}
