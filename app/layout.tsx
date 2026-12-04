import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Cole Jorgensen | GIS, Applications & Storytelling',
 description: 'Cole Jorgensen’s GIS and web mapping portfolio: spatial analysis, community resilience, remote sensing, environmental storytelling, and interactive applications. Explore eight projects, evidence, and a résumé.',
 icons: { icon: '/favicon.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}

