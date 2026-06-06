import express from 'express';
import { db } from '../db/init.js';

const router = express.Router();

// Get all subjects
router.get('/subjects', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM subjects');
    const subjects = stmt.all();
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get subject by ID
router.get('/subjects/:id', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM subjects WHERE id = ?');
    const subject = stmt.get(req.params.id);
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create subject
router.post('/subjects', (req, res) => {
  try {
    const { id, name, chapters, type } = req.body;
    const stmt = db.prepare('INSERT INTO subjects (id, name, chapters, type) VALUES (?, ?, ?, ?)');
    stmt.run(id, name, chapters, type);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update subject
router.put('/subjects/:id', (req, res) => {
  try {
    const { name, status } = req.body;
    const stmt = db.prepare('UPDATE subjects SET name = ?, status = ? WHERE id = ?');
    stmt.run(name, status, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete subject
router.delete('/subjects/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM subjects WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get topics for a subject
router.get('/subjects/:subjectId/topics', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM topics WHERE subjectId = ?');
    const topics = stmt.all(req.params.subjectId);
    res.json(topics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update topic
router.put('/topics/:id', (req, res) => {
  try {
    const { status, studyHours, problemsSolved, revisionCount, notes } = req.body;
    const stmt = db.prepare(`
      UPDATE topics 
      SET status = ?, studyHours = ?, problemsSolved = ?, revisionCount = ?, notes = ?
      WHERE id = ?
    `);
    stmt.run(status, studyHours, problemsSolved, revisionCount, notes, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bulk insert subjects and chapters
router.post('/init-subjects', (req, res) => {
  try {
    const { subjects, chapters, topics } = req.body;
    
    const subjectStmt = db.prepare('INSERT OR IGNORE INTO subjects (id, name, chapters, type) VALUES (?, ?, ?, ?)');
    const chapterStmt = db.prepare('INSERT OR IGNORE INTO chapters (id, subjectId, name) VALUES (?, ?, ?)');
    const topicStmt = db.prepare(`
      INSERT OR IGNORE INTO topics 
      (id, chapterId, subjectId, name, status, studyHours, problemsSolved, revisionCount, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertSubjects = db.transaction((subjectsList) => {
      for (const subject of subjectsList) {
        subjectStmt.run(subject.id, subject.name, JSON.stringify(subject.chapters), subject.type);
      }
    });

    const insertChapters = db.transaction((chaptersList) => {
      for (const chapter of chaptersList) {
        chapterStmt.run(chapter.id, chapter.subjectId, chapter.name);
      }
    });

    const insertTopics = db.transaction((topicsList) => {
      for (const topic of topicsList) {
        topicStmt.run(
          topic.id,
          topic.chapterId,
          topic.subjectId,
          topic.name,
          topic.status,
          topic.studyHours,
          topic.problemsSolved,
          topic.revisionCount,
          topic.notes
        );
      }
    });

    insertSubjects(subjects);
    insertChapters(chapters);
    insertTopics(topics);

    res.json({ success: true, message: 'Subjects initialized successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
