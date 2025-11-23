chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    focusing: false,
    endTime: null
  });
});

chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  if (msg.command == "START_FOCUS") {
    const currentTab = await chrome.tabs.query({ active: true, currentWindow: true });

    const minutes = msg.minutes;
    const end = Date.now() + (minutes * 60 * 1000)
    chrome.storage.local.set({
    focusing: true,
    endTime: end,
    currTab: currentTab[0].id
    });
    chrome.alarms.create("focus_end", {when: end})

    sendResponse({ ok: true });
  }

  if (msg.command === "STOP_FOCUS") {
    chrome.storage.local.set({
    focusing: false,
    endTime: null,
    currTab: null
  });
  chrome.alarms.clear("focus_end")

  sendResponse({ok: true});

  }
  return true;
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name == "focus_end") {
    chrome.storage.local.set({
      focusing: false,
      endTime: null
    });

    chrome.notifications.create({
      type: "basic",
      title: "Focus session finished",
      message: "Good job!",
      iconUrl: "public/icon128.png"
    });
  }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {

  const {focusing, currTab} = await chrome.storage.local.get(["focusing", "currTab"]);
  if (!focusing) return;

  chrome.notifications.create({
      type: "basic",
      title: "You cannot switch tabs",
      message: "Stay Focused",
      iconUrl: "public/icon128.png"
  });

  setTimeout(() => {
  chrome.tabs.update(currTab, { active: true });
}, 150);
})