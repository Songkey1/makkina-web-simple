export function MakinnaLogo({ size = 32 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '22%',
        background: 'linear-gradient(135deg, hsl(142 76% 36%), hsl(160 84% 39%))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 800,
        fontSize: Math.round(size * 0.44),
        flexShrink: 0,
        letterSpacing: '-0.03em',
      }}
      className="font-heading"
    >
      M
    </div>
  );
}
