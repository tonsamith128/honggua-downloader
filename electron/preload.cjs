const { contextBridge } = require('electron');

// Intentionally expose no filesystem, shell, or arbitrary IPC access yet.
contextBridge.exposeInMainWorld('honggua', Object.freeze({ platform: process.platform, version: '0.0.1' }));
