import { contextBridge, ipcRenderer as r } from "electron";
const inv = (c: string) => (...a: unknown[]) => r.invoke(c, ...a);
contextBridge.exposeInMainWorld("frost", {
  win: inv("win"), open: inv("open"), openPath: inv("openPath"), folder: inv("folder"), defaultDir: inv("defaultDir"),
  versions: inv("versions"), accounts: inv("accounts"), login: inv("login"), logout: inv("logout"),
  launch: inv("launch"), packs: inv("packs"), togglePack: inv("togglePack"),
  on: (c: string, f: (d: any) => void) => { const h = (_: unknown, d: any) => f(d); r.on(c, h); return () => r.removeListener(c, h); },
});
