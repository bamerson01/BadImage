// Popup script for Bad Page extension

document.addEventListener('DOMContentLoaded', () => {
  // Get current tab
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      // Send message to content script
      chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
        if (response) {
          updateStatus(response);
        }
      });
    }
  });
  
  // Button handlers
  document.getElementById('analyze-btn').addEventListener('click', () => {
    sendAction('analyze');
  });
  
  document.getElementById('toggle-overlays').addEventListener('click', () => {
    sendAction('toggleOverlays');
  });
  
  document.getElementById('export-btn').addEventListener('click', () => {
    sendAction('export');
  });
  
  document.getElementById('settings-btn').addEventListener('click', () => {
    sendAction('openSettings');
  });
});

function sendAction(action) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action });
    }
  });
}

function updateStatus(data) {
  document.getElementById('issue-count').textContent = data.issueCount || 0;
  document.getElementById('perf-score').textContent = data.performanceScore || '—';
}