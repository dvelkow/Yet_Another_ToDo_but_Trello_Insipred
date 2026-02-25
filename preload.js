const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('db', {
  getAllTasks: () => ipcRenderer.invoke('db:getAllTasks'),
  addTask: (task) => ipcRenderer.invoke('db:addTask', task),
  updateTask: (task) => ipcRenderer.invoke('db:updateTask', task),
  deleteTask: (id) => ipcRenderer.invoke('db:deleteTask', id)
});
