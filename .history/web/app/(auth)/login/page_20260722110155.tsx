import Link from 'next/link';

export default function LoginPage() {
    return (
        <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center px-6 py-16">
            <div className="w-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-brand-blue/10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">Welcome back</p>
                <h1 className="mt-3 text-3xl font-semibold text-white">Log in to RISE</h1>
                <form className="mt-8 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Email</label>
                        <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3" placeholder="alex@example.com" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Password</label>
                        <input type="password" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3" placeholder="••••••••" />
                    </div>
                    <button className="w-full rounded-full bg-brand-blue px-4 py-3 font-semibold text-white">Log in</button>
                </form>
                <p className="mt-4 text-sm text-slate-400">
                    Need an account? <Link href="/signup" className="text-brand-yellow">Create one</Link>
                </p>
            </div>
        </main>
    );
}
