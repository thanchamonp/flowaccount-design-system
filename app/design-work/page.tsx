import Link from 'next/link';

const designs = [
  {
    href: '/design-work/carousel-dashboard',
    title: 'Carousel Dashboard',
    description: 'Dashboard with carousel variants — Original, V1 (All Scroll), V2 (Boxed)',
  },
  {
    href: '/design-work/crop-141',
    title: 'CROP-141',
    description: 'CROP-141 design exploration',
  },
  {
    href: '/design-work/contact-modal',
    title: 'Contact Modal',
    description: 'รายชื่อผู้ติดต่อ — Contact creation modal with contact info and bank info sections',
  },
];

export default function DesignWorkPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f6f7f8', padding: '48px 40px', fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif" }}>
      <h1 style={{ fontFamily: "'Prompt', sans-serif", fontSize: 28, fontWeight: 400, color: '#2898cb', margin: '0 0 8px' }}>
        Design Work
      </h1>
      <p style={{ fontSize: 15, color: '#646e7a', margin: '0 0 32px' }}>
        {designs.length} design{designs.length !== 1 ? 's' : ''}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {designs.map((d) => (
          <Link key={d.href} href={d.href} style={{ textDecoration: 'none' }}>
            <div style={{
              width: 260, padding: '20px 24px', background: '#fff',
              border: '1px solid #e6e9ee', borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              cursor: 'pointer', transition: 'box-shadow 0.15s',
            }}>
              <div style={{ fontFamily: "'Prompt', sans-serif", fontSize: 16, fontWeight: 500, color: '#2898cb', marginBottom: 8 }}>
                {d.title}
              </div>
              <div style={{ fontSize: 14, color: '#646e7a', lineHeight: '20px' }}>
                {d.description}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
