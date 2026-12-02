import { useEffect, useState } from "react";
export type Settings = { version: string; ramMin: number; ramMax: number; width: number; height: number; fullscreen: boolean; dir: string; args: string; account: string };
export type Acc = { name: string; uuid: string };
export type Ctx = {
  s: Settings; set: (p: Partial<Settings>) => void; accounts: Acc[]; acc?: Acc; versions: string[]; busy: boolean;
  play: () => void; login: () => void; logout: (u: string) => void; go: (p: string) => void; err: (e: unknown) => void;
};
const defaults: Settings = { version: "1.21.4", ramMin: 1024, ramMax: 4096, width: 1280, height: 720, fullscreen: false, dir: "", args: "", account: "" };
export function useSettings() {
  const [s, set] = useState<Settings>(() => ({ ...defaults, ...JSON.parse(localStorage.getItem("frost") || "{}") }));
  useEffect(() => { localStorage.setItem("frost", JSON.stringify(s)); }, [s]);
  return [s, (p: Partial<Settings>) => set((o) => ({ ...o, ...p }))] as const;
}
export const avatar = (uuid: string) => `https://mc-heads.net/avatar/${uuid}/64`;
