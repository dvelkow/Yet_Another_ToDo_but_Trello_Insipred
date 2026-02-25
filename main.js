const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const database = require('./database');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 750,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    icon: path.join(__dirname, 'icon.ico')
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false);
}

app.whenReady().then(() => {
  database.initDatabase();

  ipcMain.handle('db:getAllTasks', () => database.getAllTasks());
  ipcMain.handle('db:addTask', (event, task) => database.addTask(task));
  ipcMain.handle('db:updateTask', (event, task) => database.updateTask(task));
  ipcMain.handle('db:deleteTask', (event, id) => database.deleteTask(id));

  createWindow();
});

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
