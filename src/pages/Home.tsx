import { useEffect, useState } from "react";
import Scene from "../components/Scene";
import Icon from "../components/Icon";
import { news, servers } from "../data";
import { Ctx } from "../settings";

function useCountdown() {
  const left = () => { const n = new Date(); let d = new Date(n.getFullYear(), 11, 25); if (n > d) d = new Date(n.getFullYear() + 1, 11, 25); return d.getTime() - n.getTime(); };
  const [ms, setMs] = useState(left);
  useEffect(() => { const i = setInterval(() => setMs(left()), 1000); return () => clearInterval(i); }, []);
  return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
}

export default function Home({ s, acc, busy, play, go }: Ctx) {
  const t = useCountdown();
  return (
    <div>
      <section className="hero">
        <Scene /><div className="shade" />
        <div className="copy">
          <span className="chip">Winter edition</span>
          <h1>Welcome to Frost Launcher.</h1>
          <p>{acc ? `Ready when you are, ${acc.name}.` : "Sign in with Microsoft to start playing."}</p>
          <div className="act">
            <button className="play" disabled={busy} onClick={play}><Icon n="play" />{busy ? "RUNNING" : "PLAY"}</button>
            <button className="ver glass" onClick={() => go("settings")}><small>Java Edition</small><b>{s.version}</b></button>
          </div>
        </div>
        <aside className="hud">
          <div className="glass cd"><small>Christmas in</small>
            <div>{t.map((v, i) => <span key={i}><b>{String(v).padStart(2, "0")}</b>{["days", "hrs", "min", "sec"][i]}</span>)}</div>
          </div>
          <div className="glass srv"><small>Featured servers</small>
            {servers.map((v) => <button key={v.name} title="Click to copy the server address" onClick={() => navigator.clipboard.writeText(v.ip)}><b>{v.name}</b><span>{v.tag}</span></button>)}
          </div>
        </aside>
      </section>
      <section className="news"><h3>News &amp; updates</h3>
        <div className="cards">{news.map((n) => <article className="glass card" key={n.title}><i style={{ background: n.bg }} /><small>{n.tag}</small><h4>{n.title}</h4><p>{n.text}</p></article>)}</div>
      </section>
    </div>
  );
}
