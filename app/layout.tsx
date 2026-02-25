import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
    subsets: ['latin'],
    variable: '--font-orbitron',
    weight: ['400', '500', '700', '900']
});

const rajdhani = Rajdhani({
    subsets: ['latin'],
    variable: '--font-rajdhani',
    weight: ['300', '400', '500', '600', '700']
});

export const metadata: Metadata = {
    title: 'Pagani Zonda R | Track-Only Hypercar',
    description: 'A cinematic showcase of the Pagani Zonda R track weapon.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${orbitron.variable} ${rajdhani.variable} antialiased bg-pagani-black text-white selection:bg-pagani-gold selection:text-pagani-black font-rajdhani`}>
                {children}
            </body>
        </html>
    );
}
