// Builds redirect rules from the saved block list whenever focus mode or the list changes.
const BLOCKED_PAGE = chrome.runtime.getURL("blocked.html");

async function applyRules() {
  const { enabled = false, sites = ["youtube.com", "facebook.com", "instagram.com", "x.com"] } =
    await chrome.storage.local.get(["enabled", "sites"]);

  const old = await chrome.declarativeNetRequest.getDynamicRules();
  const addRules = enabled
    ? sites.map((site, i) => ({
        id: i + 1,
        priority: 1,
        action: { type: "redirect", redirect: { url: BLOCKED_PAGE } },
        condition: { urlFilter: `||${site}`, resourceTypes: ["main_frame"] },
      }))
    : [];
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: old.map((r) => r.id), addRules });
}

chrome.storage.onChanged.addListener(applyRules);
chrome.runtime.onInstalled.addListener(applyRules);
chrome.runtime.onStartup.addListener(applyRules);
