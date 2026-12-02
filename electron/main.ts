import { app, BrowserWindow, ipcMain, dialog, shell, safeStorage } from "electron";
import path from "path";
import fs from "fs";
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Auth } = require("msmc");
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Client } = require("minecraft-launcher-core");

type Stored = { name: string; uuid: string; token: string };
const file = () => path.join(app.getPath("userData"), "accounts.json");
const read = (): Stored[] => { try { return JSON.parse(fs.readFileSync(file(), "utf8")); } catch { return []; } };
const write = (a: Stored[]) => fs.writeFileSync(file(), JSON.stringify(a));
// Only an encrypted Microsoft refresh token is kept. Passwords are never seen or stored.
const enc = (s: string) => (safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(s).toString("base64") : "");
const dec = (s: string) => (s ? safeStorage.decryptString(Buffer.from(s, "base64")) : "");

let win: BrowserWindow;
function create() {
  win = new BrowserWindow({
    width: 1180, height: 720, minWidth: 900, minHeight: 600, frame: false, backgroundColor: "#0b1533",
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false },
  });
  if (process.env.VITE_DEV) win.loadURL("http://localhost:5173");
  else win.loadFile(path.join(__dirname, "../dist/index.html"));
}
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());

const send = (ch: string, d: unknown) => win?.webContents.send(ch, d);
const packDir = (root: string, kind: string) => path.join(root, kind === "mods" ? "mods" : "resourcepacks");

ipcMain.handle("win", (_e, a: "min" | "max" | "close") =>
  a === "min" ? win.minimize() : a === "max" ? (win.isMaximized() ? win.unmaximize() : win.maximize()) : win.close());
ipcMain.handle("open", (_e, url: string) => (/^https:\/\//.test(url) ? shell.openExternal(url) : undefined));
ipcMain.handle("openPath", (_e, p: string) => shell.openPath(p));
ipcMain.handle("defaultDir", () => path.join(app.getPath("appData"), ".frost-launcher"));
ipcMain.handle("folder", async (_e, cur?: string) => {
  const r = await dialog.showOpenDialog(win, { properties: ["openDirectory", "createDirectory"], defaultPath: cur });
  return r.canceled ? null : r.filePaths[0];
});
ipcMain.handle("versions", async () => {
  const j: any = await (await fetch("https://piston-meta.mojang.com/mc/game/version_manifest_v2.json")).json();
  return j.versions.filter((v: any) => v.type === "release").slice(0, 40).map((v: any) => v.id);
});

ipcMain.handle("accounts", () => read().map(({ name, uuid }) => ({ name, uuid })));
ipcMain.handle("login", async () => {
  const xbox = await new Auth("select_account").launch("electron"); // official Microsoft sign-in window
  const mc = await xbox.getMinecraft();
  if (!mc.profile) throw new Error("This Microsoft account doesn't own Minecraft: Java Edition.");
  const acc = { name: mc.profile.name as string, uuid: mc.profile.id as string, token: enc(xbox.save()) };
  write([...read().filter((a) => a.uuid !== acc.uuid), acc]);
  return { name: acc.name, uuid: acc.uuid };
});
ipcMain.handle("logout", (_e, uuid: string) => write(read().filter((a) => a.uuid !== uuid)));

ipcMain.handle("launch", async (_e, o: any) => {
  const acc = read().find((a) => a.uuid === o.uuid);
  if (!acc) throw new Error("Sign in with Microsoft first.");
  const auth = new Auth("select_account");
  let xbox;
  try { xbox = await auth.refresh(dec(acc.token)); } catch { xbox = await auth.launch("electron"); }
  const mc = await xbox.getMinecraft();
  const l = new Client();
  l.on("progress", (p: any) => send("progress", { type: p.type, task: p.task, total: p.total }));
  l.on("close", () => send("closed", null));
  const proc = await l.launch({
    authorization: mc.mclc(), root: o.dir, version: { number: o.version, type: "release" },
    memory: { max: `${o.ramMax}M`, min: `${o.ramMin}M` },
    window: { width: o.width, height: o.height, fullscreen: o.fullscreen },
    customArgs: String(o.args || "").split(/\s+/).filter(Boolean),
  });
  if (!proc) throw new Error("Minecraft couldn't start. Check that Java is installed and the version is valid.");
});

ipcMain.handle("packs", (_e, root: string, kind: string) => {
  const p = packDir(root, kind); fs.mkdirSync(p, { recursive: true });
  return fs.readdirSync(p).filter((f) => /\.(jar|zip)(\.disabled)?$/.test(f)).map((f) => ({ file: f, on: !f.endsWith(".disabled") }));
});
ipcMain.handle("togglePack", (_e, root: string, kind: string, f: string) => {
  const p = packDir(root, kind);
  fs.renameSync(path.join(p, f), path.join(p, f.endsWith(".disabled") ? f.slice(0, -9) : f + ".disabled"));
});
