import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'RISE',
    description: 'Dual-mode life operating system for personal growth and social accountability.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
