chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) =>
    console.error('Failed to configure the FoE-Info side panel:', error),
  );
