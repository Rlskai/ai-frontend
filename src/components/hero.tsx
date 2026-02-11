import { Orb } from "@/components/orb";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Background vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(124,92,252,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Orb */}
      <div className="relative z-10 mb-12">
        <Orb />
      </div>

      {/* Eyebrow */}
      <p className="relative z-10 mb-6 text-[14px] font-normal tracking-[0.02em] text-muted-foreground">
        Visimate 2025 Release
      </p>

      {/* Heading */}
      <h1 className="relative z-10 mb-6 max-w-[720px] text-center text-[56px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground text-balance sm:text-[64px]">
        Automate your video workflow
      </h1>

      {/* Paragraph */}
      <p className="relative z-10 mb-10 max-w-[540px] text-center text-[17px] font-normal leading-[1.7] text-muted-foreground">
        Transform raw footage into polished content at scale. Visimate handles
        editing, captions, and publishing so your team ships faster.
      </p>

      {/* CTA Button */}
      <a
        href="#"
        className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#2e3039] bg-muted px-6 py-3 text-[14px] font-medium text-foreground transition-all duration-200 hover:border-[#3e4049] hover:bg-[#282a36]"
      >
        <span className="text-primary">✦</span>
        Learn more about Visimate
      </a>
    </section>
  );
}
