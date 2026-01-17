const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  selectVideoFile: () => ipcRenderer.invoke('select-video-file'),
  saveEncryptedVideo: (encryptedData, fileName) => ipcRenderer.invoke('save-encrypted-video', encryptedData, fileName),
  loadEncryptedVideo: (fileName) => ipcRenderer.invoke('load-encrypted-video', fileName),
  deleteEncryptedVideo: (fileName) => ipcRenderer.invoke('delete-encrypted-video', fileName),
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  chooseStorageDir: () => ipcRenderer.invoke('choose-storage-dir'),
  getStorageDir: () => ipcRenderer.invoke('get-storage-dir')
});
