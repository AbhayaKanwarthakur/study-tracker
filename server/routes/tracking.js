import express from 'express';
import { db } from '../db/init.js';

const router = express.Router();

// Get all study sessions
router.get('/sessions', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM study_sessions ORDER BY date DESC');
    const sessions = stmt.all();
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create study session
router.post('/sessions', (req, res) => {
  try {
    const { id, date, subjectId, topicId, hours, problemsSolved, notes } = req.body;
    const stmt = db.prepare(`
      INSERT INTO study_sessions 
      (id, date, subjectId, topicId, hours, problemsSolved, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(id, date, subjectId, topicId, hours, problemsSolved, notes);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete study session
router.delete('/sessions/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM study_sessions WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all revision tasks
router.get('/revisions', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM revision_tasks ORDER BY dueDate ASC');
    const revisions = stmt.all();
    res.json(revisions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create revision task
router.post('/revisions', (req, res) => {
  try {
    const { id, subjectId, topicId, revisionNumber, dueDate } = req.body;
    const stmt = db.prepare(`
      INSERT INTO revision_tasks 
      (id, subjectId, topicId, revisionNumber, dueDate)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(id, subjectId, topicId, revisionNumber, dueDate);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete revision task
router.put('/revisions/:id', (req, res) => {
  try {
    const { completed, completedDate } = req.body;
    const stmt = db.prepare('UPDATE revision_tasks SET completed = ?, completedDate = ? WHERE id = ?');
    stmt.run(completed ? 1 : 0, completedDate, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete revision task
router.delete('/revisions/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM revision_tasks WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all problem records
router.get('/problems', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM problem_records ORDER BY date DESC');
    const problems = stmt.all();
    res.json(problems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create problem record
router.post('/problems', (req, res) => {
  try {
    const { id, date, subjectId, topicId, questionsSolved, accuracy, difficulty, notes } = req.body;
    const stmt = db.prepare(`
      INSERT INTO problem_records 
      (id, date, subjectId, topicId, questionsSolved, accuracy, difficulty, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(id, date, subjectId, topicId, questionsSolved, accuracy, difficulty, notes);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete problem record
router.delete('/problems/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM problem_records WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all lab records
router.get('/labs', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM lab_records ORDER BY subjectId, experimentNumber');
    const labs = stmt.all();
    res.json(labs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create lab record
router.post('/labs', (req, res) => {
  try {
    const { id, subjectId, experimentNumber, status, recordCompletion, vivaPreparation, notes } = req.body;
    const stmt = db.prepare(`
      INSERT INTO lab_records 
      (id, subjectId, experimentNumber, status, recordCompletion, vivaPreparation, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(id, subjectId, experimentNumber, status, recordCompletion, vivaPreparation, notes);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update lab record
router.put('/labs/:id', (req, res) => {
  try {
    const { status, recordCompletion, vivaPreparation, notes } = req.body;
    const stmt = db.prepare(`
      UPDATE lab_records 
      SET status = ?, recordCompletion = ?, vivaPreparation = ?, notes = ?
      WHERE id = ?
    `);
    stmt.run(status, recordCompletion, vivaPreparation, notes, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete lab record
router.delete('/labs/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM lab_records WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
