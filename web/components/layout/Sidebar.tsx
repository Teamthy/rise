const links = ['Dashboard', 'Habits', 'Goals', 'Journal', 'Circles'];

export function Sidebar() {
    return (
        <aside className="w-64 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Workspace</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {links.map((link) => (
                    <li key={link} className="rounded-xl px-3 py-2 hover:bg-white/10">
                        {link}
                    </li>
                ))}
            </ul>
        </aside>
    );
}
