// Chromium already runs page.js in the page before X's scripts (the MAIN-world entry in manifest.json);
// that copy sets window.__viewsBack, so this one returns at once. WebKit browsers run MAIN-world
// scripts outside the page, so they rely on this injected copy.
// Isolated world: put page.js into the page's own world, early, so it sees X's API responses.
const s = document.createElement("script");
s.src = chrome.runtime.getURL("page.js");
s.onload = () => s.remove();
(document.head || document.documentElement).appendChild(s);
