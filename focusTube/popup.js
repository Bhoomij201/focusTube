const studyMode = document.getElementById("studyMode");
const channelInput = document.getElementById("channelInput");
const addBtn = document.getElementById("addChannel");
const list = document.getElementById("channelList");

// Load data
chrome.storage.sync.get(["studyMode", "channels"], data => {
  studyMode.checked = data.studyMode || false;
  render(data.channels || []);
});

// Toggle study mode
studyMode.onchange = () => {
  chrome.storage.sync.set({ studyMode: studyMode.checked });
};

// Add channel
addBtn.onclick = () => {
  const name = channelInput.value.trim();
  if (!name) return;

  chrome.storage.sync.get(["channels"], data => {
    const channels = data.channels || [];
    channels.push(name);

    chrome.storage.sync.set({ channels }, () => {
      render(channels);
      channelInput.value = "";
    });
  });
};

// Render list
function render(channels) {
  list.innerHTML = "";

  channels.forEach((name, index) => {
    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.marginBottom = "5px";

    const text = document.createElement("span");
    text.textContent = name;

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = () => editChannel(index, name);

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.onclick = () => deleteChannel(index);

    const btns = document.createElement("div");
    btns.appendChild(editBtn);
    btns.appendChild(delBtn);

    li.appendChild(text);
    li.appendChild(btns);
    list.appendChild(li);
  });
}

// Delete
function deleteChannel(index) {
  chrome.storage.sync.get(["channels"], data => {
    const channels = data.channels || [];
    channels.splice(index, 1);
    chrome.storage.sync.set({ channels }, () => render(channels));
  });
}

// Edit
function editChannel(index, oldName) {
  const newName = prompt("Edit channel name:", oldName);
  if (!newName) return;

  chrome.storage.sync.get(["channels"], data => {
    const channels = data.channels || [];
    channels[index] = newName.trim();
    chrome.storage.sync.set({ channels }, () => render(channels));
  });
}
