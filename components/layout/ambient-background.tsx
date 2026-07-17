

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 grid-bg opacity-60" />

      <div
        className="animate-aurora absolute -left-40 top-[-10%] h-[560px] w-[560px] rounded-full bg-accent/25 blur-[120px]"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="animate-aurora absolute right-[-15%] top-[15%] h-[620px] w-[620px] rounded-full bg-accent-2/25 blur-[140px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-aurora absolute bottom-[-15%] left-[20%] h-[520px] w-[520px] rounded-full bg-success/10 blur-[130px]"
        style={{ animationDelay: "-11s" }}
      />
      <div
        className="animate-aurora absolute bottom-[5%] right-[5%] h-[480px] w-[480px] rounded-full bg-accent/15 blur-[130px]"
        style={{ animationDelay: "-3s" }}
      />

      <div className="noise-overlay" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_120%_60%_at_50%_-10%,transparent_40%,var(--color-bg)_100%)]" />
    </div>
  );
}
