import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { db, initializeDatabase } from './db/init.js';
import subjectsRouter from './routes/subjects.js';
import trackingRouter from './routes/tracking.js';
import planningRouter from './routes/planning.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
initializeDatabase();

// Routes
app.use('/api', subjectsRouter);
app.use('/api', trackingRouter);
app.use('/api', planningRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', database: 'Connected' });
});

// Migration endpoint - for migrating data from localStorage to database
app.post('/api/migrate', (req, res) => {
  try {
    const data = req.body;
    
    // Import syllabus data
    if (data.subjects) {
      const subjectStmt = db.prepare('INSERT OR REPLACE INTO subjects (id, name, chapters, type) VALUES (?, ?, ?, ?)');
      const chapterStmt = db.prepare('INSERT OR REPLACE INTO chapters (id, subjectId, name, status) VALUES (?, ?, ?, ?)');
      const topicStmt = db.prepare(`
        INSERT OR REPLACE INTO topics 
        (id, chapterId, subjectId, name, status, studyHours, problemsSolved, revisionCount, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      for (const subject of data.subjects) {
        subjectStmt.run(subject.id, subject.name, JSON.stringify(subject.chapters), subject.type);
        
        for (const chapter of subject.chapters) {
          chapterStmt.run(chapter.id, subject.id, chapter.name, chapter.status);
          
          for (const topic of chapter.topics) {
            topicStmt.run(
              topic.id,
              chapter.id,
              subject.id,
              topic.name,
              topic.status,
              topic.studyHours,
              topic.problemsSolved,
              topic.revisionCount,
              topic.notes
            );
          }
        }
      }
    }

    // Import study sessions
    if (data.studySessions) {
      const sessionStmt = db.prepare(`
        INSERT OR REPLACE INTO study_sessions 
        (id, date, subjectId, topicId, hours, problemsSolved, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      for (const session of data.studySessions) {
        sessionStmt.run(session.id, session.date, session.subjectId, session.topicId, session.hours, session.problemsSolved, session.notes);
      }
    }

    // Import revision tasks
    if (data.revisionTasks) {
      const revisionStmt = db.prepare(`
        INSERT OR REPLACE INTO revision_tasks 
        (id, subjectId, topicId, revisionNumber, dueDate, completed, completedDate)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      for (const task of data.revisionTasks) {
        revisionStmt.run(task.id, task.subjectId, task.topicId, task.revisionNumber, task.dueDate, task.completed ? 1 : 0, task.completedDate);
      }
    }

    // Import problem records
    if (data.problemRecords) {
      const problemStmt = db.prepare(`
        INSERT OR REPLACE INTO problem_records 
        (id, date, subjectId, topicId, questionsSolved, accuracy, difficulty, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const problem of data.problemRecords) {
        problemStmt.run(problem.id, problem.date, problem.subjectId, problem.topicId, problem.questionsSolved, problem.accuracy, problem.difficulty, problem.notes);
      }
    }

    // Import lab records
    if (data.labRecords) {
      const labStmt = db.prepare(`
        INSERT OR REPLACE INTO lab_records 
        (id, subjectId, experimentNumber, status, recordCompletion, vivaPreparation, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      for (const lab of data.labRecords) {
        labStmt.run(lab.id, lab.subjectId, lab.experimentNumber, lab.status, lab.recordCompletion, lab.vivaPreparation, lab.notes);
      }
    }

    // Import SGPA entries
    if (data.sgpaEntries) {
      const sgpaStmt = db.prepare(`
        INSERT OR REPLACE INTO sgpa_entries 
        (id, subjectId, midSem, assignment, lab, endSem, total, grade, gradePoints)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const entry of data.sgpaEntries) {
        sgpaStmt.run(entry.id, entry.subjectId, entry.midSem, entry.assignment, entry.lab, entry.endSem, entry.total, entry.grade, entry.gradePoints);
      }
    }

    // Import daily goals
    if (data.dailyGoals) {
      const goalStmt = db.prepare(`
        INSERT OR REPLACE INTO daily_goals 
        (id, date, goalDescription, targetHours, completed)
        VALUES (?, ?, ?, ?, ?)
      `);
      for (const goal of data.dailyGoals) {
        goalStmt.run(goal.id, goal.date, goal.goalDescription, goal.targetHours, goal.completed ? 1 : 0);
      }
    }

    // Import app state
    if (data.lastStudyDate || data.currentStreak !== undefined) {
      const stateStmt = db.prepare(`
        UPDATE app_state 
        SET lastStudyDate = ?, currentStreak = ?
        WHERE id = ?
      `);
      stateStmt.run(data.lastStudyDate || null, data.currentStreak || 0, 'app-state');
    }

    res.json({ success: true, message: 'Data migrated successfully' });
  } catch (error) {
    console.error('Migration error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export database for REPL
app.get('/api/export', (req, res) => {
  try {
    const subjects = db.prepare('SELECT * FROM subjects').all();
    const studySessions = db.prepare('SELECT * FROM study_sessions').all();
    const revisions = db.prepare('SELECT * FROM revision_tasks').all();
    const problems = db.prepare('SELECT * FROM problem_records').all();
    const labs = db.prepare('SELECT * FROM lab_records').all();
    const sgpa = db.prepare('SELECT * FROM sgpa_entries').all();
    const goals = db.prepare('SELECT * FROM daily_goals').all();

    res.json({
      subjects,
      studySessions,
      revisionTasks: revisions,
      problemRecords: problems,
      labRecords: labs,
      sgpaEntries: sgpa,
      dailyGoals: goals
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: semester3.db`);
  console.log(`🔌 API ready for React frontend`);
});
