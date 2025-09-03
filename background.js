chrome.tabs.onCreated.addListener(async (newTab) => {
  // Get all tabs in the current window
  let tabs = await chrome.tabs.query({ currentWindow: true });

  // If more than 1 tab exists, close the others (keep the latest one)
  if (tabs.length > 4) {
    for (let tab of tabs) {
      if (tab.id !== newTab.id) {
        chrome.tabs.remove(tab.id);
      }
    }
  }
});
