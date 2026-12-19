import { ImageResponse } from 'next/og';
export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';
export async function GET() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg, #123B5D 0%, #0F6A59 100%)', borderRadius: 36 }}>
      <div style={{ width: 146, height: 146, borderRadius: 73, background: '#DDF2E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="116" height="116" viewBox="0 0 48 48" fill="none"><path d="M6 34c6-12 12-18 18-18s12 6 18 18" stroke="#123B5D" strokeWidth="3.2" strokeLinecap="round"/><path d="M10 34c5-9 10-13.5 14-13.5S33 25 38 34" stroke="#16A36A" strokeWidth="2.6" strokeLinecap="round"/><rect x="14.2" y="22" width="2.8" height="12" rx="1" fill="#123B5D"/><rect x="22.6" y="18" width="2.8" height="16" rx="1" fill="#16A36A"/><rect x="31" y="22" width="2.8" height="12" rx="1" fill="#F59E0B"/><path d="M15.6 20v-6m0 0-2.2 2.4m2.2-2.4 2.2 2.4" stroke="#123B5D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M24 16V9m0 0-2.2 2.4M24 9l2.2 2.4" stroke="#16A36A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M32.4 20v-6m0 0-2.2 2.4m2.2-2.4 2.2 2.4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>, { ...size }
  );
}
