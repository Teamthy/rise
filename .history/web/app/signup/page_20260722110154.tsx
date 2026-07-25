export default function SignUpPage() {
    return (
        <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center px-6 py-16">
            <div className="w-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-brand-blue/10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">Start your rise</p>
                <h1 className="mt-3 text-3xl font-semibold text-white">Create your account</h1>
                <p className="mt-3 text-slate-300">Register with email or continue with Google or Apple later in the MVP roadmap.</p>

                <form className="mt-8 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Full name</label>
                        <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-0" placeholder="Alex Morgan" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Email</label>
                        <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-0" placeholder="alex@example.com" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Password</label>
                        <input type="password" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-0" placeholder="Minimum 8 chars" />
                    </div>
                    <button className="w-full rounded-full bg-brand-blue px-4 py-3 font-semibold text-white">Create account</button>
                </form>
            </div>
        </main>
    );
}
