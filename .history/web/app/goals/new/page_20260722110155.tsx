import Link from 'next/link';

export default function NewGoalPage() {
    return (
        <main className="mx-auto max-w-2xl px-4 py-8">
            <Link href="/goals" className="text-sm text-slate-400">← Back</Link>
            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8">
                <h1 className="text-3xl font-semibold text-white">Create a goal</h1>
                <form className="mt-6 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Goal title</label>
                        <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3" placeholder="Run a half marathon" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Target date</label>
                        <input type="date" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3" />
                    </div>
                    <button className="rounded-full bg-brand-blue px-4 py-2 font-semibold text-white">Save goal</button>
                </form>
            </div>
        </main>
    );
}
