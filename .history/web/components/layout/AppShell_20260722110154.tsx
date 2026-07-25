export function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-brand-navy text-brand-offwhite">
            <header className="border-b border-white/10 bg-slate-950/40 px-6 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">RISE</p>
            </header>
            <main className="px-6 py-8">{children}</main>
        </div>
    );
}
