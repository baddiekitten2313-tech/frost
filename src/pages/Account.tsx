import { Ctx, avatar } from "../settings";
export default function Account({ accounts, s, set, login, logout }: Ctx) {
  return (
    <div className="acct">
      <h2>Accounts</h2>
      <p className="sub">Sign-in happens on Microsoft's official page, so Frost Launcher never sees or stores your password. A Minecraft: Java Edition licence is required to play.</p>
      <div className="list">
        {accounts.map((a) => (
          <div key={a.uuid} className={"glass row" + (a.uuid === s.account ? " sel" : "")}>
            <img src={avatar(a.uuid)} alt="" /><div><b>{a.name}</b><small>Microsoft account</small></div>
            <button className="btn" onClick={() => set({ account: a.uuid })}>{a.uuid === s.account ? "Selected" : "Use"}</button>
            <button className="btn ghost" onClick={() => logout(a.uuid)}>Remove</button>
          </div>
        ))}
        {!accounts.length && <div className="glass empty">No accounts yet.</div>}
      </div>
      <button className="play sm" onClick={login}>Sign in with Microsoft</button>
    </div>
  );
}
