import { useEffect, useState } from "react";
import { Ctx } from "../settings";

const tabs = ["Game", "Java", "Mods & packs", "Launch"];
type Pack = { file: string; on: boolean };

export default function Settings({ s, set, versions, err }: Ctx) {
  const [t, setT] = useState(0);
  const [kind, setKind] = useState<"mods" | "resourcepacks">("mods");
  const [list, setList] = useState<Pack[]>([]);
  const load = () => { if (s.dir && t === 2) window.frost.packs(s.dir, kind).then(setList).catch(err); };
  useEffect(load, [kind, s.dir, t]);
  const browse = async () => { const p = await window.frost.folder(s.dir); if (p) set({ dir: p }); };
  const toggle = (f: string) => window.frost.togglePack(s.dir, kind, f).then(load).catch(err);
  const num = (k: "width" | "height") => (e: React.ChangeEvent<HTMLInputElement>) => set({ [k]: Number(e.target.value) || 0 });

  return (
    <div className="settings">
      <nav className="subnav">{tabs.map((x, i) => <button key={x} className={i === t ? "on" : ""} onClick={() => setT(i)}>{x}</button>)}</nav>
      <div className="panel glass">
        {t === 0 && <>
          <h2>Game</h2>
          <label className="f">Minecraft version
            <select value={s.version} onChange={(e) => set({ version: e.target.value })}>{[...new Set([s.version, ...versions])].map((v) => <option key={v}>{v}</option>)}</select></label>
          <div className="two">
            <label className="f">Width<input type="number" value={s.width} onChange={num("width")} /></label>
            <label className="f">Height<input type="number" value={s.height} onChange={num("height")} /></label>
          </div>
          <div className="pk"><span>Start in fullscreen</span><label className="sw"><input type="checkbox" checked={s.fullscreen} onChange={(e) => set({ fullscreen: e.target.checked })} /><i /></label></div>
          <label className="f">Installation directory
            <div className="inline"><input readOnly value={s.dir} /><button className="btn" onClick={browse}>Browse</button><button className="btn" onClick={() => window.frost.openPath(s.dir)}>Open</button></div></label>
        </>}
        {t === 1 && <>
          <h2>Java memory</h2>
          <label className="f">Maximum: {(s.ramMax / 1024).toFixed(1)} GB
            <input type="range" min={1024} max={16384} step={512} value={s.ramMax} onChange={(e) => set({ ramMax: +e.target.value, ramMin: Math.min(s.ramMin, +e.target.value) })} /></label>
          <label className="f">Minimum: {(s.ramMin / 1024).toFixed(1)} GB
            <input type="range" min={512} max={s.ramMax} step={512} value={s.ramMin} onChange={(e) => set({ ramMin: +e.target.value })} /></label>
        </>}
        {t === 2 && <>
          <h2>Mods &amp; packs</h2>
          <div className="inline">
            <button className={"btn" + (kind === "mods" ? " sel" : "")} onClick={() => setKind("mods")}>Mods</button>
            <button className={"btn" + (kind === "resourcepacks" ? " sel" : "")} onClick={() => setKind("resourcepacks")}>Resource packs</button>
            <div style={{ flex: 1 }} /><button className="btn" onClick={() => window.frost.openPath(s.dir + (kind === "mods" ? "/mods" : "/resourcepacks"))}>Open folder</button>
          </div>
          {list.length === 0 && <p className="sub">Nothing here yet. Drop .jar (mods) or .zip (packs) files into the folder.</p>}
          {list.map((p) => <div className="pk" key={p.file}><span>{p.file.replace(/\.disabled$/, "")}</span><label className="sw"><input type="checkbox" checked={p.on} onChange={() => toggle(p.file)} /><i /></label></div>)}
        </>}
        {t === 3 && <>
          <h2>Launch options</h2>
          <label className="f">Extra JVM arguments<input value={s.args} placeholder="-XX:+UseG1GC -Dfile.encoding=UTF-8" onChange={(e) => set({ args: e.target.value })} /></label>
          <p className="sub">Java must be installed on this PC. Changes apply the next time you press PLAY.</p>
        </>}
      </div>
    </div>
  );
}
