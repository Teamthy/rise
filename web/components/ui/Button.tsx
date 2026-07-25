type ButtonProps = {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary';
};

export function Button({ children, variant = 'primary' }: ButtonProps) {
    const base = 'rounded-full px-4 py-2 font-semibold transition';
    const styles = variant === 'primary' ? 'bg-brand-blue text-white hover:bg-brand-blue/90' : 'border border-white/20 text-brand-offwhite hover:bg-white/10';

    return <button className={`${base} ${styles}`}>{children}</button>;
}
