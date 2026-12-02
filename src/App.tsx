import { useEffect, useState } from "react";
import Snow from "./components/Snow";
import Icon from "./components/Icon";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Account from "./pages/Account";
import { DISCORD_URL } from "./data";
import { Acc, Ctx, avatar, useSettings } from "./settings";

const nav = [["home", "Home", "home"], ["settings", "Settings", "settings"], ["account", "Account", "user"]];

export default function App() {
  const [s, set] = useSettings();
  const [page, setPage] = useState("home");
  const [boot, setBoot] = useState(true);
  const [accounts, setAccounts] = useState<Acc[]>([]);
  const [versions, setVersions] = useState<string[]>([s.version]);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ task: string; pct: number } | null>(null);
  const [error, setError] = useState("");
  const err = (e: unknown) => setError(String((e as Error)?.message ?? e).replace(/^Error invoking remote method '[^']+': (Error: )?/, ""));

  useEffect(() => {
    const t = setTimeout(() => setBoot(false), 2600);
    window.frost.accounts().then(setAccounts);
    window.frost.versions().then(setVersions).catch(() => {});
    if (!s.dir) window.frost.defaultDir().then((dir: string) => set({ dir }));
    const a = window.frost.on("progress", (p) => setProg({ task: p.type, pct: p.total ? Math.round((p.task / p.total) * 100) : 0 }));
    const b = window.frost.on("closed", () => { setBusy(false); setProg(null); });
    return () => { clearTimeout(t); a(); b(); };
  }, []);

  const acc = accounts.find((a) => a.uuid === s.account) ?? accounts[0];
  const login = () => window.frost.login().then((a: Acc) => { setAccounts((x) => [...x.filter((y) => y.uuid !== a.uuid), a]); set({ account: a.uuid }); }).catch(err);
  const logout = (u: string) => window.frost.logout(u).then(() => setAccounts((x) => x.filter((y) => y.uuid !== u)));
  const play = () => {
    if (!acc) { err("Sign in with Microsoft first, then hit PLAY."); setPage("account"); return; }
    setBusy(true);
    window.frost.launch({ ...s, uuid: acc.uuid }).then(() => setProg(null)).catch((e) => { err(e); setBusy(false); setProg(null); });
  };
  const ctx: Ctx = { s, set, accounts, acc, versions, busy, play, login, logout, go: setPage, err };

  return (
    <div className="app">
      <Snow />
      {boot && <div className="boot"><Icon n="snow" /><h1>Frost Launcher</h1><div className="bootbar"><i /></div></div>}
      <header className="bar">
        <b className="brand"><Icon n="snow" />Frost Launcher</b>
        <div className="lights" />
        <div className="ctl">{["min", "max", "close"].map((a) => <button key={a} className={a} aria-label={a} onClick={() => window.frost.win(a)}><Icon n={a} /></button>)}</div>
      </header>
      <aside className="side">
        {nav.map(([id, label, icon]) => <button key={id} className={"nav" + (page === id ? " on" : "")} onClick={() => setPage(id)}><Icon n={icon} /><span>{label}</span></button>)}
        <div style={{ flex: 1 }} />
        <button className="discord" onClick={() => window.frost.open(DISCORD_URL)}><Icon n="discord" /><span>Join our Discord</span></button>
        <div className="me glass">
          {acc ? <img src={avatar(acc.uuid)} alt="" /> : <img alt="" />}
          <div><b>{acc?.name ?? "Not signed in"}</b><small>{acc ? "Microsoft · Online" : "Sign in to play"}</small></div>
        </div>
      </aside>
      <main key={page} className="page">
        {page === "home" && <Home {...ctx} />}
        {page === "settings" && <Settings {...ctx} />}
        {page === "account" && <Account {...ctx} />}
      </main>
      {prog && <div className="prog"><span>Downloading {prog.task}</span><div><i style={{ width: prog.pct + "%" }} /></div><b>{prog.pct}%</b></div>}
      {error && <div className="toast" role="alert"><h4>Something went sideways</h4><p>{error}</p><button onClick={() => setError("")}>Dismiss</button></div>}
    </div>
  );
}
