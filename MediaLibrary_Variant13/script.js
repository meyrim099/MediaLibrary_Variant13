// 13-нұсқа: MediaItem моделінде durationSeconds (JavaScript Number)
// және format өрістері қолданылады.
// Медиа ұзақтығы секундпен сақталады.
// PlaylistService функциялары төменде көрсетілген.
const mediaItems = [
  { id: 1, title: "Көктемгі әуен", durationSeconds: 210, format: "mp3", type: "AUDIO", token: "demo-audio-token" },
  { id: 2, title: "Қазақстан табиғаты", durationSeconds: 360, format: "mp4", type: "VIDEO", token: "demo-video-token" },
  { id: 3, title: "Технология туралы подкаст", durationSeconds: 1500, format: "mp3", type: "PODCAST", token: "demo-podcast-token" },
  { id: 4, title: "Қала көрінісі", durationSeconds: 480, format: "webm", type: "VIDEO", token: "demo-city-token" }
];

let playlist = [];

const typeNames = { AUDIO: "Аудио", VIDEO: "Видео", PODCAST: "Подкаст" };
const library = document.getElementById("library");
const playlistEl = document.getElementById("playlist");
const filterEl = document.getElementById("filter");
const statusEl = document.getElementById("status");

function formatDuration(seconds) {
  // durationSeconds санмен сақталады; минут:секунд форматында көрсетіледі.
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderLibrary() {
  const filter = filterEl.value;
  const visibleItems = mediaItems.filter(item => filter === "ALL" || item.type === filter);
  library.innerHTML = visibleItems.map(item => `
    <article class="media-card">
      <span class="tag">${typeNames[item.type]}</span>
      <h3>${item.title}</h3>
      <p class="muted">${formatDuration(item.durationSeconds)} · ${item.format.toUpperCase()}</p>
      <button onclick="addToPlaylist(${item.id})">＋ Тізімге қосу</button>
    </article>
  `).join("");
}

// PlaylistService: элемент қосу
function addToPlaylist(id) {
  const item = mediaItems.find(media => media.id === id);

  if (!item) {
    statusEl.textContent = "Медиа элементі табылмады!";
    return;
  }

  if (playlist.some(media => media.id === id)) {
    statusEl.textContent = "Бұл элемент тізімде бар!";
    return;
  }

  playlist.push(item);
  renderPlaylist();

  statusEl.textContent = `«${item.title}» ойнату тізіміне қосылды.`;
}

// PlaylistService: ойнату ретін өзгерту.
function moveItem(index, direction) {
  const target = index + direction;
  if (target < 0 || target >= playlist.length) return;
  [playlist[index], playlist[target]] = [playlist[target], playlist[index]];
  renderPlaylist();
  statusEl.textContent = "Ойнату тізімінің реті өзгертілді.";
}

function removeItem(index) {
  playlist.splice(index, 1);
  renderPlaylist();
  statusEl.textContent = "Элемент тізімнен алынды.";
}

function renderPlaylist() {
  playlistEl.innerHTML = playlist.map((item, index) => `
    <li>
      <span><strong>${index + 1}. ${item.title}</strong><br>
      <small>${typeNames[item.type]} · ${formatDuration(item.durationSeconds)} · ${item.format}</small></span>
      <span class="item-actions">
        <button class="secondary" onclick="moveItem(${index}, -1)">↑</button>
        <button class="secondary" onclick="moveItem(${index}, 1)">↓</button>
        <button class="secondary" onclick="removeItem(${index})">✕</button>
      </span>
    </li>
  `).join("");
}

// getPlaybackUrl: токен мен сапа параметрлерін қосады.
// Бұл оқу демосы: нақты серверге қосылмайды.
function getPlaybackUrl(item, quality) {
  const baseUrl = `https://media.example.local/play/${item.id}`;
  return `${baseUrl}?token=${encodeURIComponent(item.token)}&quality=${encodeURIComponent(quality)}&format=${encodeURIComponent(item.format)}`;
}

document.getElementById("playBtn").addEventListener("click", () => {
  if (playlist.length === 0) {
    statusEl.textContent = "Алдымен медиа элементін ойнату тізіміне қосыңыз.";
    return;
  }
  const item = playlist[0];
  const quality = "1080p";
  document.getElementById("nowPlaying").textContent = `▶ ${item.title}`;
  document.getElementById("playInfo").textContent = `${typeNames[item.type]} · ${formatDuration(item.durationSeconds)} · ${item.format}`;
  statusEl.textContent = `Демо playback URL: ${getPlaybackUrl(item, quality)}`;
});

filterEl.addEventListener("change", renderLibrary);
renderLibrary();
renderPlaylist();
