const P: Record<string, string> = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10", settings: "M4 7h10M18 7h2M4 17h2M10 17h10", user: "M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-6 15-6 16 0",
  discord: "M5 6c3-2 11-2 14 0 2 4 3 8 2 12-3 2-5 2-6 1l-1-1h-2l-1 1c-1 1-3 1-6-1-1-4 0-8 2-12z", min: "M5 12h14", max: "M6 6h12v12H6z",
  close: "M6 6l12 12M18 6L6 18", snow: "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7", play: "M8 5l11 7-11 7z",
};
export default function Icon({ n }: { n: string }) {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>;
}
