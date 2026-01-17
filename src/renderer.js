// Icon SVG sebagai string
const icons = {
  lock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
  eye: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
  eyeOff: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
  film: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>',
  upload: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
  play: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
  pause: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
  volume: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',
  volumeX: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>',
  maximize: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
  logout: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
};

// State Management
let state = {
  isUnlocked: false,
  password: '',
  savedPasswordHash: null,
  isFirstTime: true,
  inventory: [],
  currentVideo: null,
  isPlaying: false,
  isMuted: false,
  progress: 0,
  duration: 0,
  currentTime: 0,
  isLoading: false,
  showPassword: false,
  currentBlobUrl: null, // Track blob URL for cleanup
  storageDir: ''
};

// Crypto Functions
function hashPassword(password) {
  return CryptoJS.SHA256(password).toString();
}

function encryptData(data, password) {
  return CryptoJS.AES.encrypt(data, password).toString();
}

function decryptData(encryptedData, password) {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, password);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    return null;
  }
}

// Load saved data
function loadSavedData() {
  const savedHash = localStorage.getItem('appPasswordHash');
  const savedInventory = localStorage.getItem('videoInventory');
  
  if (savedHash) {
    state.savedPasswordHash = savedHash;
    state.isFirstTime = false;
  }
  
  if (savedInventory) {
    state.inventory = JSON.parse(savedInventory);
  }
}

// Save inventory
function saveInventory() {
  localStorage.setItem('videoInventory', JSON.stringify(state.inventory));
}

// Custom Dialog Functions
function showDialog(title, message, type = 'alert', defaultValue = '') {
  return new Promise((resolve) => {
    const dialogHtml = `
      <div class="dialog-overlay" id="dialog-overlay">
        <div class="dialog-box">
          <h3>${title}</h3>
          ${type === 'prompt' ? `
            <input type="text" id="dialog-input" class="dialog-input" value="${defaultValue}" autofocus>
          ` : `
            <p>${message}</p>
          `}
          <div class="dialog-buttons">
            ${type === 'prompt' ? `
              <button class="dialog-btn dialog-btn-secondary" onclick="closeDialog(false)">Batal</button>
              <button class="dialog-btn dialog-btn-primary" onclick="closeDialog(true)">OK</button>
            ` : `
              <button class="dialog-btn dialog-btn-primary" onclick="closeDialog(true)">OK</button>
            `}
          </div>
        </div>
      </div>
    `;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = dialogHtml;
    document.body.appendChild(tempDiv.firstElementChild);

    window.closeDialog = (confirmed) => {
      const overlay = document.getElementById('dialog-overlay');
      const input = document.getElementById('dialog-input');
      const value = input ? input.value : null;
      overlay.remove();
      delete window.closeDialog;
      resolve(confirmed ? (type === 'prompt' ? value : true) : null);
    };

    if (type === 'prompt') {
      const input = document.getElementById('dialog-input');
      input.focus();
      input.select();
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') window.closeDialog(true);
      });
    }
  });
}

function showAlert(message) {
  return showDialog('Pemberitahuan', message, 'alert');
}

function showPrompt(title, defaultValue = '') {
  return showDialog(title, '', 'prompt', defaultValue);
}

function showConfirm(message) {
  return new Promise((resolve) => {
    const dialogHtml = `
      <div class="dialog-overlay" id="dialog-overlay">
        <div class="dialog-box">
          <h3>Konfirmasi</h3>
          <p>${message}</p>
          <div class="dialog-buttons">
            <button class="dialog-btn dialog-btn-secondary" onclick="closeDialog(false)">Batal</button>
            <button class="dialog-btn dialog-btn-primary" onclick="closeDialog(true)">Ya</button>
          </div>
        </div>
      </div>
    `;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = dialogHtml;
    document.body.appendChild(tempDiv.firstElementChild);

    window.closeDialog = (confirmed) => {
      const overlay = document.getElementById('dialog-overlay');
      overlay.remove();
      delete window.closeDialog;
      resolve(confirmed);
    };
  });
}

// Format time
function formatTime(time) {
  if (isNaN(time)) return '0:00';
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = Math.floor(time % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Render Functions
function renderAuthScreen() {
  const isFirstTime = state.isFirstTime;
  
  return `
    <div class="auth-container">
      <div class="auth-box">
        <div class="auth-header">
          <div class="icon-large">${icons.lock}</div>
          <h1>${isFirstTime ? 'Buat Password' : 'Masukkan Password'}</h1>
          <p>${isFirstTime ? 'Buat password untuk mengamankan video' : 'Unlock aplikasi rahasia'}</p>
        </div>

        <div class="auth-form">
          <div class="input-group">
            <input
              type="${state.showPassword ? 'text' : 'password'}"
              id="password-input"
              placeholder="Password"
              value="${state.password}"
            />
            <button class="toggle-password" onclick="togglePasswordVisibility()">
              ${state.showPassword ? icons.eyeOff : icons.eye}
            </button>
          </div>

          ${isFirstTime ? `
            <div class="input-group">
              <input
                type="${state.showPassword ? 'text' : 'password'}"
                id="confirm-password-input"
                placeholder="Konfirmasi Password"
              />
            </div>
          ` : ''}

          <div id="auth-error" class="error-message" style="display: none;"></div>

          <button class="auth-button" onclick="${isFirstTime ? 'handleSetPassword()' : 'handleLogin()'}">
            ${isFirstTime ? 'Buat Password' : 'Unlock'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderMainApp() {
  return `
    <div class="app-container">
      <!-- Header -->
      <div class="app-header">
        <div class="header-left">
          <div class="icon-medium">${icons.film}</div>
          <h1>Secret Video Player</h1>
        </div>
        <div class="header-actions">
          <button class="settings-button" onclick="handleChooseStorageDir()" ${state.isLoading ? 'disabled' : ''}>
            Storage
          </button>
          <button class="logout-button" onclick="handleLogout()">
            <span class="icon-small">${icons.logout}</span>
            Lock
          </button>
        </div>
      </div>

      <div class="main-content">
        <!-- Sidebar -->
        <div class="sidebar">
          <div class="sidebar-header">
            <h2>Video Inventory</h2>
            <span class="video-count">${state.inventory.length} video</span>
          </div>
          <div class="storage-path">
            <span class="small">Lokasi simpan: ${state.storageDir ? state.storageDir : 'Default (AppData)'}</span>
          </div>

          <button class="add-video-button" onclick="handleAddVideo()" ${state.isLoading ? 'disabled' : ''}>
            <span class="icon-small">${icons.upload}</span>
            ${state.isLoading ? 'Mengenkripsi...' : 'Tambah Video'}
          </button>

          <div class="inventory-list">
            ${state.inventory.length === 0 ? `
              <div class="empty-inventory">
                <div class="icon-large">${icons.film}</div>
                <p>Belum ada video</p>
                <p class="small">Upload video pertama</p>
              </div>
            ` : state.inventory.map(video => `
              <div class="inventory-item ${state.currentVideo?.id === video.id ? 'active' : ''}" onclick="playVideo(${video.id})">
                <div class="video-info">
                  <span class="icon-small">${icons.film}</span>
                  <div class="video-details">
                    <h3>${video.title}</h3>
                    <p class="video-meta">
                      <span class="icon-tiny">${icons.clock}</span>
                      ${new Date(video.addedDate).toLocaleDateString('id-ID')}
                      <span class="separator">•</span>
                      ${video.size}
                    </p>
                  </div>
                </div>
                <button class="delete-button" onclick="event.stopPropagation(); deleteVideo(${video.id})">
                  <span class="icon-tiny">${icons.trash}</span>
                </button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Player Area -->
        <div class="player-area">
          ${renderPlayerArea()}
        </div>
      </div>
    </div>
  `;
}

function renderPlayerArea() {
  if (!state.currentVideo) {
    return `
      <div class="no-video">
        <div class="icon-xlarge">${icons.film}</div>
        <h2>Pilih video dari inventory</h2>
        <p>atau upload video baru untuk mulai</p>
      </div>
    `;
  }

  if (state.isLoading) {
    return `
      <div class="loading">
        <div class="spinner"></div>
        <p>Mendekripsi video...</p>
      </div>
    `;
  }

  return `
    <div class="video-container">
      <h2 class="video-title">${state.currentVideo.title}</h2>
      
      <div class="video-wrapper">
        <video id="video-player" src="${state.currentVideo.decryptedSrc}" preload="auto"></video>

        <div class="video-controls">
          <div class="progress-bar" onclick="handleProgressClick(event)">
            <div class="progress-fill" style="width: ${state.progress}%"></div>
          </div>

          <div class="controls-buttons">
            <div class="controls-left">
              <button onclick="togglePlay()">
                ${state.isPlaying ? icons.pause : icons.play}
              </button>
              <button onclick="toggleMute()">
                ${state.isMuted ? icons.volumeX : icons.volume}
              </button>
              <span class="time-display">
                ${formatTime(state.currentTime)} / ${formatTime(state.duration)}
              </span>
            </div>
            <button onclick="handleFullscreen()">
              ${icons.maximize}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Event Handlers
function togglePasswordVisibility() {
  state.showPassword = !state.showPassword;
  render();
}

function handleSetPassword() {
  const password = document.getElementById('password-input').value;
  const confirmPassword = document.getElementById('confirm-password-input').value;
  const errorEl = document.getElementById('auth-error');

  if (password.length < 6) {
    errorEl.textContent = 'Password minimal 6 karakter';
    errorEl.style.display = 'block';
    return;
  }

  if (password !== confirmPassword) {
    errorEl.textContent = 'Password tidak cocok';
    errorEl.style.display = 'block';
    return;
  }

  const hash = hashPassword(password);
  localStorage.setItem('appPasswordHash', hash);
  state.savedPasswordHash = hash;
  state.password = password;
  state.isUnlocked = true;
  render();
}

function handleLogin() {
  const password = document.getElementById('password-input').value;
  const errorEl = document.getElementById('auth-error');
  
  const hash = hashPassword(password);
  if (hash === state.savedPasswordHash) {
    state.password = password;
    state.isUnlocked = true;
    errorEl.style.display = 'none';
    render();
  } else {
    errorEl.textContent = 'Password salah!';
    errorEl.style.display = 'block';
  }
}

function handleLogout() {
  // Cleanup blob URL
  if (state.currentBlobUrl) {
    URL.revokeObjectURL(state.currentBlobUrl);
    state.currentBlobUrl = null;
  }
  
  state.isUnlocked = false;
  state.password = '';
  state.currentVideo = null;
  state.isPlaying = false;
  render();
}

async function handleAddVideo() {
  state.isLoading = true;
  render();

  try {
    const result = await window.electronAPI.selectVideoFile();
    
    if (result.canceled) {
      state.isLoading = false;
      render();
      return;
    }

    if (!result.success) {
      await showAlert('Gagal membaca file: ' + result.error);
      state.isLoading = false;
      render();
      return;
    }

    const videoTitle = await showPrompt('Nama video:', result.fileName.replace(/\.[^/.]+$/, ''));
    
    if (!videoTitle) {
      state.isLoading = false;
      render();
      return;
    }

    // Encrypt video data
    const encrypted = encryptData(result.data, state.password);
    
    // Save to file system
    const fileName = `video_${Date.now()}`;
    const saveResult = await window.electronAPI.saveEncryptedVideo(encrypted, fileName);
    
    if (!saveResult.success) {
      await showAlert('Gagal menyimpan video: ' + saveResult.error);
      state.isLoading = false;
      render();
      return;
    }

    // Add to inventory
    const newVideo = {
      id: Date.now(),
      title: videoTitle,
      fileName: fileName,
      addedDate: new Date().toISOString(),
      size: result.size
    };

    state.inventory.push(newVideo);
    saveInventory();
    state.isLoading = false;
    render();
    
    await showAlert('Video berhasil ditambahkan!');
  } catch (error) {
    await showAlert('Error: ' + error.message);
    state.isLoading = false;
    render();
  }
}

async function playVideo(videoId) {
  const video = state.inventory.find(v => v.id === videoId);
  if (!video) return;

  // Cleanup previous blob URL to prevent memory leak
  if (state.currentBlobUrl) {
    URL.revokeObjectURL(state.currentBlobUrl);
    state.currentBlobUrl = null;
  }

  state.isLoading = true;
  state.currentVideo = video;
  render();

  try {
    // Load encrypted video
    const result = await window.electronAPI.loadEncryptedVideo(video.fileName);
    
    if (!result.success) {
      await showAlert('Gagal memuat video: ' + result.error);
      state.isLoading = false;
      state.currentVideo = null;
      render();
      return;
    }

    // Decrypt using CryptoJS
    const decrypted = decryptData(result.data, state.password);
    
    if (!decrypted) {
      await showAlert('Gagal mendekripsi video');
      state.isLoading = false;
      state.currentVideo = null;
      render();
      return;
    }

    // Convert base64 to Blob for better performance
    const binaryString = atob(decrypted);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: 'video/mp4' });
    const blobUrl = URL.createObjectURL(blob);
    
    state.currentBlobUrl = blobUrl;
    state.currentVideo.decryptedSrc = blobUrl;
    state.isLoading = false;
    render();

    // Setup video element
    setTimeout(() => {
      const videoEl = document.getElementById('video-player');
      if (videoEl) {
        setupVideoElement(videoEl);
        // Preload untuk smooth playback
        videoEl.load();
      }
    }, 100);
  } catch (error) {
    await showAlert('Error: ' + error.message);
    state.isLoading = false;
    state.currentVideo = null;
    render();
  }
}

async function deleteVideo(videoId) {
  const confirmed = await showConfirm('Hapus video ini?');
  if (!confirmed) return;

  const video = state.inventory.find(v => v.id === videoId);
  if (!video) return;

  try {
    await window.electronAPI.deleteEncryptedVideo(video.fileName);
    state.inventory = state.inventory.filter(v => v.id !== videoId);
    saveInventory();
    
    if (state.currentVideo?.id === videoId) {
      // Cleanup blob URL
      if (state.currentBlobUrl) {
        URL.revokeObjectURL(state.currentBlobUrl);
        state.currentBlobUrl = null;
      }
      state.currentVideo = null;
      state.isPlaying = false;
    }
    
    render();
  } catch (error) {
    await showAlert('Gagal menghapus video: ' + error.message);
  }
}

function setupVideoElement(videoEl) {
  videoEl.addEventListener('timeupdate', () => {
    state.currentTime = videoEl.currentTime;
    state.progress = (videoEl.currentTime / videoEl.duration) * 100;
    updatePlayerControls();
  });

  videoEl.addEventListener('loadedmetadata', () => {
    state.duration = videoEl.duration;
    updatePlayerControls();
  });

  videoEl.addEventListener('ended', () => {
    state.isPlaying = false;
    render();
  });
}

function togglePlay() {
  const videoEl = document.getElementById('video-player');
  if (!videoEl) return;

  if (state.isPlaying) {
    videoEl.pause();
  } else {
    videoEl.play();
  }
  state.isPlaying = !state.isPlaying;
  render();
}

function toggleMute() {
  const videoEl = document.getElementById('video-player');
  if (!videoEl) return;

  videoEl.muted = !state.isMuted;
  state.isMuted = !state.isMuted;
  render();
}

function handleProgressClick(event) {
  const videoEl = document.getElementById('video-player');
  if (!videoEl) return;

  const rect = event.currentTarget.getBoundingClientRect();
  const pos = (event.clientX - rect.left) / rect.width;
  videoEl.currentTime = pos * videoEl.duration;
}

function handleFullscreen() {
  const videoEl = document.getElementById('video-player');
  if (!videoEl) return;

  if (videoEl.requestFullscreen) {
    videoEl.requestFullscreen();
  }
}

function updatePlayerControls() {
  const progressFill = document.querySelector('.progress-fill');
  const timeDisplay = document.querySelector('.time-display');
  
  if (progressFill) {
    progressFill.style.width = `${state.progress}%`;
  }
  
  if (timeDisplay) {
    timeDisplay.textContent = `${formatTime(state.currentTime)} / ${formatTime(state.duration)}`;
  }
}

// Main Render
function render() {
  const app = document.getElementById('app');
  if (!state.isUnlocked) {
    app.innerHTML = renderAuthScreen();
  } else {
    app.innerHTML = renderMainApp();
  }
}

// Initialize
async function initStorageDir() {
  try {
    const res = await window.electronAPI.getStorageDir();
    if (res && res.success) {
      state.storageDir = res.path;
      render();
    }
  } catch (e) {}
}

async function handleChooseStorageDir() {
  try {
    const res = await window.electronAPI.chooseStorageDir();
    if (res && res.success) {
      state.storageDir = res.path;
      await showAlert('Lokasi penyimpanan diperbarui:\n' + res.path);
      render();
    }
  } catch (e) {
    await showAlert('Gagal memilih lokasi: ' + e.message);
  }
}

loadSavedData();
render();
initStorageDir();