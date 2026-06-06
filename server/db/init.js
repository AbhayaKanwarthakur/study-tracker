import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'semester3.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

function initializeDatabase() {
  // Create subjects table
  db.exec(`
    CREATE TABLE IF NOT EXISTS subjects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      chapters TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT DEFAULT 'not-started'
    )
  `);

  // Create chapters table
  db.exec(`
    CREATE TABLE IF NOT EXISTS chapters (
      id TEXT PRIMARY KEY,
      subjectId TEXT NOT NULL,
      name TEXT NOT NULL,
      status TEXT DEFAULT 'not-started',
      FOREIGN KEY (subjectId) REFERENCES subjects(id)
    )
  `);

  // Create topics table
  db.exec(`
    CREATE TABLE IF NOT EXISTS topics (
      id TEXT PRIMARY KEY,
      chapterId TEXT NOT NULL,
      subjectId TEXT NOT NULL,
      name TEXT NOT NULL,
      status TEXT DEFAULT 'not-started',
      studyHours REAL DEFAULT 0,
      problemsSolved INTEGER DEFAULT 0,
      revisionCount INTEGER DEFAULT 0,
      notes TEXT DEFAULT '',
      FOREIGN KEY (chapterId) REFERENCES chapters(id),
      FOREIGN KEY (subjectId) REFERENCES subjects(id)
    )
  `);

  // Create study sessions table
  db.exec(`
    CREATE TABLE IF NOT EXISTS study_sessions (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      subjectId TEXT NOT NULL,
      topicId TEXT NOT NULL,
      hours REAL NOT NULL,
      problemsSolved INTEGER NOT NULL,
      notes TEXT DEFAULT '',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subjectId) REFERENCES subjects(id),
      FOREIGN KEY (topicId) REFERENCES topics(id)
    )
  `);

  // Create revision tasks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS revision_tasks (
      id TEXT PRIMARY KEY,
      subjectId TEXT NOT NULL,
      topicId TEXT NOT NULL,
      revisionNumber INTEGER NOT NULL,
      dueDate TEXT NOT NULL,
      completed BOOLEAN DEFAULT 0,
      completedDate TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subjectId) REFERENCES subjects(id),
      FOREIGN KEY (topicId) REFERENCES topics(id)
    )
  `);

  // Create problem records table
  db.exec(`
    CREATE TABLE IF NOT EXISTS problem_records (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      subjectId TEXT NOT NULL,
      topicId TEXT NOT NULL,
      questionsSolved INTEGER NOT NULL,
      accuracy REAL NOT NULL,
      difficulty TEXT NOT NULL,
      notes TEXT DEFAULT '',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subjectId) REFERENCES subjects(id),
      FOREIGN KEY (topicId) REFERENCES topics(id)
    )
  `);

  // Create lab records table
  db.exec(`
    CREATE TABLE IF NOT EXISTS lab_records (
      id TEXT PRIMARY KEY,
      subjectId TEXT NOT NULL,
      experimentNumber INTEGER NOT NULL,
      status TEXT NOT NULL,
      recordCompletion REAL DEFAULT 0,
      vivaPreparation REAL DEFAULT 0,
      notes TEXT DEFAULT '',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subjectId) REFERENCES subjects(id)
    )
  `);

  // Create SGPA entries table
  db.exec(`
    CREATE TABLE IF NOT EXISTS sgpa_entries (
      id TEXT PRIMARY KEY,
      subjectId TEXT NOT NULL,
      midSem REAL NOT NULL,
      assignment REAL NOT NULL,
      lab REAL NOT NULL,
      endSem REAL NOT NULL,
      total REAL NOT NULL,
      grade TEXT NOT NULL,
      gradePoints REAL NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subjectId) REFERENCES subjects(id)
    )
  `);

  // Create daily goals table
  db.exec(`
    CREATE TABLE IF NOT EXISTS daily_goals (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      goalDescription TEXT NOT NULL,
      targetHours REAL DEFAULT 4,
      completed BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create app state table (for metadata like streak, last study date)
  db.exec(`
    CREATE TABLE IF NOT EXISTS app_state (
      id TEXT PRIMARY KEY,
      lastStudyDate TEXT,
      currentStreak INTEGER DEFAULT 0,
      motivationalQuote TEXT DEFAULT ''
    )
  `);

  console.log('✅ Database initialized successfully');
}

export { db, initializeDatabase };
