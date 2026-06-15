// Capture d'écran headless via CDP (Edge). Usage: node shot.mjs <url> <out.png> [w] [h] [full]
const [url, outPath, w = "1440", h = "900", full = "0"] = process.argv.slice(2);
const CDP = "http://localhost:9224";

async function rpc(ws, id, method, params) {
  return new Promise((resolve, reject) => {
    const onMsg = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id === id) {
        ws.removeEventListener("message", onMsg);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      }
    };
    ws.addEventListener("message", onMsg);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const targets = await (await fetch(`${CDP}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })).json();
const wsUrl = targets.webSocketDebuggerUrl;
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));

let id = 1;
await rpc(ws, id++, "Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await rpc(ws, id++, "Emulation.setDeviceMetricsOverride", {
  width: Number(w), height: Number(h), deviceScaleFactor: 1, mobile: Number(w) < 700,
  screenWidth: Number(w), screenHeight: Number(h), positionX: 0, positionY: 0, dontSetVisibleSize: false,
});
await rpc(ws, id++, "Page.enable", {});
await rpc(ws, id++, "Page.navigate", { url });
await new Promise((r) => setTimeout(r, 2600));

const { data } = await rpc(ws, id++, "Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: full === "1",
  clip: full === "1" ? undefined : { x: 0, y: 0, width: Number(w), height: Number(h), scale: 1 },
});
const { writeFile } = await import("node:fs/promises");
await writeFile(outPath, Buffer.from(data, "base64"));
console.log("saved", outPath);
ws.close();
process.exit(0);
