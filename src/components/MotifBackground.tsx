/** The soft sunrise glow behind the app's screens, as a page background. */
export default function MotifBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px] overflow-hidden"
      style={{
        backgroundImage: [
          "radial-gradient(620px 460px at 92% 6%, rgba(255,153,61,0.42), transparent 70%)",
          "radial-gradient(560px 420px at 2% 46%, rgba(255,199,158,0.5), transparent 70%)",
          "radial-gradient(520px 380px at 74% 72%, rgba(255,214,102,0.32), transparent 70%)",
          "radial-gradient(560px 400px at 26% 92%, rgba(199,184,255,0.3), transparent 70%)",
        ].join(","),
        maskImage: "linear-gradient(#000 65%, transparent)",
      }}
    />
  );
}
