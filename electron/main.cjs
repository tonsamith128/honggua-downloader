'use strict';
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const { fetchEpisodeList } = require('./public-hongguo');
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 620,
    title: 'Honggua Downloader', backgroundColor: '#10131b',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  if (!app.isPackaged && process.env.VITE_DEV_SERVER_URL) win.loadURL(process.env.VITE_DEV_SERVER_URL);
  else win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}
ipcMain.handle('honggua:public-episodes', async (_event, seriesId) => {
  try { return { ok: true, data: await fetchEpisodeList(seriesId) }; }
  catch (error) { return { ok: false, error: String(error?.message || 'Unable to load public series metadata.') }; }
});
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
