// Function to create context menu item
function createContextMenu() {
  chrome.contextMenus.create({
    id: "archive-link",
    title: "Open in Archive.ph",
    contexts: ["link"]
  });
}

// Create context menu item when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  createContextMenu();
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "archive-link" && info.linkUrl) {
    // Construct the archive.ph URL by prepending the archive.ph domain
    const archiveUrl = `https://archive.ph/${info.linkUrl}`;
    
    // Open in a new tab
    chrome.tabs.create({
      url: archiveUrl,
      active: true
    });
  }
});

