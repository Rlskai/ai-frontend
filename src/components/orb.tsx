export function Orb() {
  return (
    <div className="relative mx-auto h-[280px] w-[280px]">
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full opacity-40 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, #7c5cfc 0%, transparent 70%)",
        }}
      />

      {/* Main sphere */}
      <div
        className="absolute inset-[20px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 25%, #2a2640 0%, #13111c 40%, #08090a 75%)",
          boxShadow:
            "inset -4px -8px 40px rgba(124,92,252,0.15), inset 2px 2px 20px rgba(255,255,255,0.03)",
        }}
      />

      {/* Rim light (top-right arc) */}
      <div
        className="absolute inset-[20px] rounded-full"
        style={{
          background:
            "linear-gradient(135deg, transparent 40%, rgba(124,92,252,0.25) 55%, transparent 70%)",
        }}
      />

      {/* Specular highlight */}
      <div
        className="absolute left-[30%] top-[15%] h-[45%] w-[50%] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #ffffff 0%, transparent 70%)",
        }}
      />

      {/* Diagonal stripe accents (3 lines across sphere) */}
      <div className="absolute inset-[20px] overflow-hidden rounded-full">
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                -35deg,
                transparent 28%,
                rgba(124,92,252,0.12) 29%,
                rgba(124,92,252,0.12) 30%,
                transparent 31%,
                transparent 42%,
                rgba(124,92,252,0.08) 43%,
                rgba(124,92,252,0.08) 44%,
                transparent 45%,
                transparent 56%,
                rgba(124,92,252,0.05) 57%,
                rgba(124,92,252,0.05) 58%,
                transparent 59%
              )
            `,
          }}
        />
      </div>
    </div>
  );
}
