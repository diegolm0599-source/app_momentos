const PARTICLES = [
  { left: "3%", size: 3, duration: 5, delay: 0, opacity: 0.7 },
  { left: "10%", size: 2, duration: 4, delay: 0.5, opacity: 0.5 },
  { left: "18%", size: 4, duration: 6.2, delay: 1.2, opacity: 0.6 },
  { left: "25%", size: 2, duration: 4.5, delay: 0.8, opacity: 0.4 },
  { left: "33%", size: 3, duration: 5.5, delay: 2, opacity: 0.7 },
  { left: "41%", size: 5, duration: 7, delay: 0.3, opacity: 0.22 },
  { left: "48%", size: 2, duration: 4, delay: 1.7, opacity: 0.6 },
  { left: "56%", size: 3, duration: 5.1, delay: 0.9, opacity: 0.5 },
  { left: "64%", size: 4, duration: 6, delay: 2.5, opacity: 0.65 },
  { left: "71%", size: 2, duration: 4.5, delay: 1.4, opacity: 0.45 },
  { left: "78%", size: 3, duration: 5.5, delay: 0.6, opacity: 0.6 },
  { left: "85%", size: 4, duration: 6.5, delay: 1.9, opacity: 0.5 },
  { left: "91%", size: 2, duration: 4, delay: 2.8, opacity: 0.7 },
  { left: "6%", size: 2, duration: 4.2, delay: 3, opacity: 0.4 },
  { left: "15%", size: 4, duration: 7.2, delay: 2.1, opacity: 0.28 },
  { left: "29%", size: 2, duration: 5, delay: 0.4, opacity: 0.58 },
  { left: "52%", size: 3, duration: 6.1, delay: 1.5, opacity: 0.5 },
  { left: "74%", size: 2, duration: 4.6, delay: 2.2, opacity: 0.7 },
  { left: "88%", size: 3, duration: 5.5, delay: 0.7, opacity: 0.42 },
  { left: "96%", size: 3, duration: 5.2, delay: 1.1, opacity: 0.55 },
];

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute bottom-[-6px] rounded-full bg-gold"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `floatUp ${p.duration}s ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
