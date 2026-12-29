const DEFAULT_SITES = ["youtube.com", "facebook.com", "instagram.com", "x.com"];
const $ = (id) => document.getElementById(id);

async function render() {
  const { enabled = false, sites = DEFAULT_SITES } = await chrome.storage.local.get(["enabled", "sites"]);
  $("status").textContent = enabled ? "Focus mode: ON" : "Focus mode: OFF";
  $("toggle").textContent = enabled ? "Turn off" : "Turn on";
  $("sites").value = sites.join("\n");
}

$("toggle").onclick = async () => {
  const { enabled = false } = await chrome.storage.local.get("enabled");
  await chrome.storage.local.set({ enabled: !enabled });
  render();
};

$("save").onclick = async () => {
  const sites = $("sites").value.split("\n").map((s) => s.trim()).filter(Boolean);
  await chrome.storage.local.set({ sites });
  render();
};

render();
