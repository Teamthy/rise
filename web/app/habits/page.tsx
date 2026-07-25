import Link from 'next/link';

const habits = [
    { id: '1', name: 'Morning routine', frequency: 'Daily', streak: 12 },
    { id: '2', name: 'Read 30 mins', frequency: 'Daily', streak: 7 },
];

export default function HabitsPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">Personal mode</p>
                    <h1 className="text-3xl font-semibold text-white">Habits</h1>
                </div>
                <Link href="/habits/new" className="rounded-full bg-brand-blue px-4 py-2 font-semibold text-white">
                    + New habit
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {habits.map((habit) => (
                    <div key={habit.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-white">{habit.name}</h2>
                            <span className="rounded-full bg-brand-yellow/15 px-3 py-1 text-sm font-semibold text-brand-yellow">
                                {habit.streak} day streak
                            </span>
                        </div>
                        <p className="mt-3 text-sm text-slate-400">Frequency: {habit.frequency}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
