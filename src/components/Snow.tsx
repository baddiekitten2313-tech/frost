import { useEffect, useRef } from "react";
const COL = ["#ffffff", "#9fe0ff", "#ff6b7d", "#5df0a0"];
export default function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    let w = 0, h = 0, id = 0;
    const fit = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    fit(); addEventListener("resize", fit);
    const f = Array.from({ length: 130 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.4 + 0.6, v: Math.random() * 0.9 + 0.3, p: Math.random() * 6 }));
    const sp: { x: number; y: number; vx: number; vy: number; l: number; c: string }[] = [];
    const mv = (e: MouseEvent) => { for (let i = 0; i < 2; i++) sp.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.4, vy: Math.random() * 1.2 + 0.2, l: 1, c: COL[Math.floor(Math.random() * 4)] }); };
    addEventListener("mousemove", mv);
    const loop = () => {
      x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.85)";
      for (const s of f) { s.y += s.v; s.p += 0.02; s.x += Math.sin(s.p) * 0.4; if (s.y > h) { s.y = -5; s.x = Math.random() * w; } x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.3); x.fill(); }
      for (let i = sp.length - 1; i >= 0; i--) { const q = sp[i]; q.x += q.vx; q.y += q.vy; q.l -= 0.03; if (q.l <= 0) { sp.splice(i, 1); continue; } x.globalAlpha = q.l; x.fillStyle = q.c; x.fillRect(q.x, q.y, 3, 3); }
      x.globalAlpha = 1; id = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", fit); removeEventListener("mousemove", mv); };
  }, []);
  return <canvas ref={ref} className="snow" />;
}
