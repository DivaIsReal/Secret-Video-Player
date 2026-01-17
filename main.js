const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const crypto = require('crypto');
const fsSync = require('fs');

let mainWindow;
let storageDir = null; // custom directory chosen by user

async function getDefaultStorageDir() {
  const userDataPath = app.getPath('userData');
  return path.join(userDataPath, 'encrypted_videos');
}

async function getConfigPath() {
  const userDataPath = app.getPath('userData');
  return path.join(userDataPath, 'config.json');
}

async function loadConfig() {
  try {
    const configPath = await getConfigPath();
    const data = await fs.readFile(configPath, 'utf8');
    const cfg = JSON.parse(data);
    if (cfg && cfg.storageDir) {
      storageDir = cfg.storageDir;
    }
  } catch (e) {
    // ignore if config doesn't exist
  }
}

async function saveConfig() {
  try {
    const configPath = await getConfigPath();
    const cfg = { storageDir };
    await fs.writeFile(configPath, JSON.stringify(cfg, null, 2), 'utf8');
  } catch (e) {
    // ignore write errors
  }
}

async function ensureDir(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (e) {}
}

async function getActiveStorageDir() {
  const dir = storageDir || await getDefaultStorageDir();
  await ensureDir(dir);
  return dir;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    backgroundColor: '#0f0f0f',
    autoHideMenuBar: true
  });

  loadConfig().then(() => {
    // ensure default/custom storage dir exists
    getActiveStorageDir();
  });

  mainWindow.loadFile('src/index.html');
  
  // Buka DevTools untuk debugging (comment jika sudah production)
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('select-video-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Videos', extensions: ['mp4', 'mkv', 'avi', 'mov', 'webm'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    try {
      const fileBuffer = await fs.readFile(filePath);
      const base64 = fileBuffer.toString('base64');
      const fileName = path.basename(filePath);
      
      return {
        success: true,
        fileName: fileName,
        data: base64,
        size: (base64.length / 1024 / 1024).toFixed(2) + ' MB'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  return { success: false, canceled: true };
});

ipcMain.handle('save-encrypted-video', async (event, encryptedData, fileName) => {
  try {
    const videosDir = await getActiveStorageDir();
    const filePath = path.join(videosDir, `${fileName}.enc`);
    await fs.writeFile(filePath, encryptedData, 'utf8');
    
    return { success: true, path: filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('load-encrypted-video', async (event, fileName) => {
  try {
    const videosDir = await getActiveStorageDir();
    const filePath = path.join(videosDir, `${fileName}.enc`);
    
    const data = await fs.readFile(filePath, 'utf8');
    return { success: true, data: data };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('delete-encrypted-video', async (event, fileName) => {
  try {
    const videosDir = await getActiveStorageDir();
    const filePath = path.join(videosDir, `${fileName}.enc`);
    
    await fs.unlink(filePath);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// Storage directory selection
ipcMain.handle('choose-storage-dir', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory', 'createDirectory']
  });

  if (!result.canceled && result.filePaths.length > 0) {
    storageDir = result.filePaths[0];
    await ensureDir(storageDir);
    await saveConfig();
    return { success: true, path: storageDir };
  }
  return { success: false, canceled: true };
});

ipcMain.handle('get-storage-dir', async () => {
  const dir = await getActiveStorageDir();
  return { success: true, path: dir };
});
