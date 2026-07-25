const habits = [
    { name: 'Morning routine', streak: 12, status: 'On track' },
    { name: 'Read 30 mins', streak: 7, status: 'Needs attention' },
    { name: 'Workout', streak: 4, status: 'On track' },
];

const circles = ['Study squad', 'Family', 'Fitness crew'];

export default function DashboardPage() {
    return (
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">Personal mode</p>
                        <h1 className="mt-2 text-3xl font-semibold text-white">Good morning, Alex</h1>
                        <p className="mt-2 text-slate-300">Your habits and goals are ready for the day.</p>
                    </div>
                    <div className="rounded-2xl border border-brand-blue/30 bg-brand-blue/10 px-4 py-3 text-sm text-brand-offwhite">
                        3 habits due today • 1 goal in progress
                    </div>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-white">Today&apos;s habits</h2>
                            <span className="text-sm text-slate-400">Streaks</span>
                        </div>
                        <div className="mt-4 space-y-3">
                            {habits.map((habit) => (
                                <div key={habit.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                    <div>
                                        <p className="font-medium text-white">{habit.name}</p>
                                        <p className="text-sm text-slate-400">{habit.status}</p>
                                    </div>
                                    <div className="rounded-full bg-brand-yellow/15 px-3 py-1 text-sm font-semibold text-brand-yellow">
                                        {habit.streak} day streak
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                        <h2 className="text-xl font-semibold text-white">Social circles</h2>
                        <div className="mt-4 space-y-3">
                            {circles.map((circle) => (
                                <div key={circle} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                                    {circle}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
