const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');

let db;

function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'todos.db');
  db = new Database(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      isIdea INTEGER DEFAULT 0,
      startTime TEXT NOT NULL,
      endTime TEXT,
      completed INTEGER DEFAULT 0,
      images TEXT DEFAULT '[]'
    )
  `);

  // Add columns if they don't exist (for existing databases)
  const columns = db.prepare("PRAGMA table_info(tasks)").all();
  const colNames = columns.map(col => col.name);
  if (!colNames.includes('images')) {
    db.exec("ALTER TABLE tasks ADD COLUMN images TEXT DEFAULT '[]'");
  }
  if (!colNames.includes('started')) {
    db.exec("ALTER TABLE tasks ADD COLUMN started INTEGER DEFAULT 0");
  }

  return db;
}

function getAllTasks() {
  const rows = db.prepare('SELECT * FROM tasks ORDER BY startTime DESC').all();
  return rows.map(row => ({
    id: row.id,
    title: row.title,
    isIdea: row.isIdea === 1,
    startTime: row.startTime,
    endTime: row.endTime,
    completed: row.completed === 1,
    started: row.started === 1,
    images: JSON.parse(row.images || '[]')
  }));
}

function addTask(task) {
  const stmt = db.prepare(`
    INSERT INTO tasks (id, title, isIdea, startTime, endTime, completed, started, images)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    task.id,
    task.title,
    task.isIdea ? 1 : 0,
    task.startTime,
    task.endTime,
    task.completed ? 1 : 0,
    task.started ? 1 : 0,
    JSON.stringify(task.images || [])
  );
}

function updateTask(task) {
  const stmt = db.prepare(`
    UPDATE tasks SET title = ?, isIdea = ?, startTime = ?, endTime = ?, completed = ?, started = ?, images = ?
    WHERE id = ?
  `);
  stmt.run(
    task.title,
    task.isIdea ? 1 : 0,
    task.startTime,
    task.endTime,
    task.completed ? 1 : 0,
    task.started ? 1 : 0,
    JSON.stringify(task.images || []),
    task.id
  );
}

function deleteTask(id) {
  const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
  stmt.run(id);
}

module.exports = {
  initDatabase,
  getAllTasks,
  addTask,
  updateTask,
  deleteTask
};
