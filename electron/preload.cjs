'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('honggua', Object.freeze({
  platform: process.platform,
  version: '0.0.1',
  fetchPublicEpisodes: (seriesId) => ipcRenderer.invoke('honggua:public-episodes', String(seriesId || ''))
}));
