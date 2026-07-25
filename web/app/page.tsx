import Link from 'next/link';

const features = [
    { title: 'Personal mode', description: 'Track habits, goals, mood, and journaling privately.' },
    { title: 'Social mode', description: 'Create circles for friends, family, teams, and study groups.' },
    { title: 'AI coaching', description: 'Get insights that connect your growth across both modes.' },
];

export default function HomePage() {
    return (
        <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
            <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-brand-blue/10 backdrop-blur">
                <p className="mb-4 inline-flex rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-3 py-1 text-sm font-semibold text-brand-yellow">
                    Rise. Together.
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-brand-offwhite sm:text-6xl">
                    A life operating system for your private growth and shared accountability.
                </h1>
                <p className="mt-6 max-w-3xl text-lg text-slate-300">
                    RISE brings habits, goals, mood, journals, and circles into one calm experience built for people who want to grow alone and together.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="/signup" className="rounded-full bg-brand-blue px-6 py-3 font-semibold text-white transition hover:bg-brand-blue/90">
                        Create account
                    </Link>
                    <Link href="/dashboard" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-brand-offwhite transition hover:bg-white/10">
                        Preview dashboard
                    </Link>
                </div>
            </section>

            <section className="mt-10 grid gap-6 md:grid-cols-3">
                {features.map((feature) => (
                    <div key={feature.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                        <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
                        <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
                    </div>
                ))}
            </section>
        </main>
    );
}
