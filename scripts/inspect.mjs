const url = process.argv[2] || "http://localhost:4321/";
const CDP = "http://localhost:9224";
async function rpc(ws, id, method, params) {
  return new Promise((res, rej) => {
    const on = (ev) => { const m = JSON.parse(ev.data); if (m.id === id) { ws.removeEventListener("message", on); m.error ? rej(new Error(m.error.message)) : res(m.result); } };
    ws.addEventListener("message", on);
    ws.send(JSON.stringify({ id, method, params }));
  });
}
const t = await (await fetch(`${CDP}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 1;
await rpc(ws, id++, "Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844, positionX: 0, positionY: 0, dontSetVisibleSize: false });
await rpc(ws, id++, "Page.enable", {});
await rpc(ws, id++, "Page.navigate", { url });
await new Promise((r) => setTimeout(r, 2200));
const expr = `(() => {
  const h1 = document.querySelector('main h1');
  const word = h1 && h1.querySelector('.text-grad');
  const cs = word && getComputedStyle(word);
  const h1cs = h1 && getComputedStyle(h1);
  return JSON.stringify({
    innerWidth: window.innerWidth,
    docScrollWidth: document.documentElement.scrollWidth,
    h1: h1 && { w: Math.round(h1.getBoundingClientRect().width), scroll: h1.scrollWidth, ws: h1cs.whiteSpace, tw: h1cs.textWrap || h1cs['text-wrap'], fs: h1cs.fontSize, overflow: h1cs.overflowX },
    word: word && { text: JSON.stringify(word.textContent), w: Math.round(word.getBoundingClientRect().width), ws: cs.whiteSpace, fs: cs.fontSize, display: cs.display },
    parent: h1 && { w: Math.round(h1.parentElement.getBoundingClientRect().width), tag: h1.parentElement.className.slice(0,40) },
  }, null, 2);
})()`;
const r = await rpc(ws, id++, "Runtime.evaluate", { expression: expr, returnByValue: true });
console.log(r.result.value);
ws.close(); process.exit(0);
