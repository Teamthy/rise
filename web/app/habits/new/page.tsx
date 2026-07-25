import Link from 'next/link';

export default function NewHabitPage() {
    return (
        <main className="mx-auto max-w-2xl px-4 py-8">
            <Link href="/habits" className="text-sm text-slate-400">← Back</Link>
            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8">
                <h1 className="text-3xl font-semibold text-white">Create a habit</h1>
                <form className="mt-6 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Habit name</label>
                        <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3" placeholder="Drink water" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Frequency</label>
                        <select className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3">
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Custom</option>
                        </select>
                    </div>
                    <button className="rounded-full bg-brand-blue px-4 py-2 font-semibold text-white">Save habit</button>
                </form>
            </div>
        </main>
    );
}
