let lastUrl = location.href;

setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    runFocusTube();
  }
}, 500);

runFocusTube();

function runFocusTube() {
  chrome.storage.sync.get(["studyMode", "channels"], data => {
    if (!data.studyMode) return;

    hideDistractions();
    waitForChannelAndCheck(data.channels || []);
  });
}

function waitForChannelAndCheck(allowedChannels) {
  const interval = setInterval(() => {
    const channelEl = document.querySelector(
      "ytd-channel-name a"
    );

    if (!channelEl) return;

    clearInterval(interval);

    const channelName = channelEl.innerText.toLowerCase();

    const allowed = allowedChannels.some(ch =>
      channelName.includes(ch.toLowerCase())
    );

    if (!allowed) {
      blockPage();
    }
  }, 500);
}

function hideDistractions() {
  const selectors = [
    "ytd-shorts",
    "#comments",
    "#secondary",
    "ytd-mini-guide-renderer",
    "ytd-rich-grid-renderer"
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.style.display = "none";
    });
  });
}

function blockPage() {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      font-size:26px;
      font-weight:bold;
    ">
      🚫 Blocked in Study Mode
    </div>
  `;
}
