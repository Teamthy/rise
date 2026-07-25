import Link from 'next/link';

const goals = [
    { id: '1', title: 'Read 24 books', deadline: 'December 2026', progress: '40%' },
    { id: '2', title: 'Run 5k', deadline: 'September 2026', progress: '65%' },
];

export default function GoalsPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">Goal setting</p>
                    <h1 className="text-3xl font-semibold text-white">Goals</h1>
                </div>
                <Link href="/goals/new" className="rounded-full bg-brand-blue px-4 py-2 font-semibold text-white">
                    + New goal
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {goals.map((goal) => (
                    <div key={goal.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-xl font-semibold text-white">{goal.title}</h2>
                        <p className="mt-2 text-sm text-slate-400">Deadline: {goal.deadline}</p>
                        <div className="mt-4 h-2 rounded-full bg-slate-800">
                            <div className="h-2 rounded-full bg-brand-blue" style={{ width: goal.progress }} />
                        </div>
                        <p className="mt-2 text-sm text-brand-yellow">Progress: {goal.progress}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
