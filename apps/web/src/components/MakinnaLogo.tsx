export function MakinnaLogo({ size = 32 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '22%',
        background: 'linear-gradient(135deg, hsl(142 76% 36%), hsl(160 84% 39%))',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 10px 22px rgba(15, 23, 42, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 800,
        fontSize: Math.round(size * 0.44),
        flexShrink: 0,
        letterSpacing: '-0.03em',
      }}
      className="font-heading dark:shadow-[0_12px_24px_rgba(0,0,0,0.38)]"
    >
      M
    </div>
  );
}
