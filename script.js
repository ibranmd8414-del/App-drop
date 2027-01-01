const apkInput = document.getElementById("apk-input");
const downloadButton = document.getElementById("download-button");
const downloadLabel = document.getElementById("download-label");
const versionLabel = document.getElementById("version-label");
const fileSize = document.getElementById("file-size");
const toast = document.getElementById("toast");

let selectedApkUrl = null;

function formatBytes(bytes) {
  if (!bytes) return "0 MB";
  const megabytes = bytes / (1024 * 1024);
  return `${megabytes >= 10 ? megabytes.toFixed(1) : megabytes.toFixed(2)} MB`;
}

apkInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (selectedApkUrl) URL.revokeObjectURL(selectedApkUrl);
  selectedApkUrl = URL.createObjectURL(file);

  downloadButton.href = selectedApkUrl;
  downloadButton.setAttribute("download", file.name);
  downloadLabel.textContent = "Download APK";
  versionLabel.textContent = file.name;
  fileSize.textContent = formatBytes(file.size);

  toast.textContent = `${file.name} is ready to download`;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
});

