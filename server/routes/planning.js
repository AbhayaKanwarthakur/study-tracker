import express from 'express';
import { db } from '../db/init.js';

const router = express.Router();

// Get all SGPA entries
router.get('/sgpa', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM sgpa_entries');
    const entries = stmt.all();
    res.json(entries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create/Update SGPA entry
router.post('/sgpa', (req, res) => {
  try {
    const { id, subjectId, midSem, assignment, lab, endSem, total, grade, gradePoints } = req.body;
    
    // Check if entry exists
    const existingStmt = db.prepare('SELECT id FROM sgpa_entries WHERE id = ?');
    const existing = existingStmt.get(id);
    
    if (existing) {
      const updateStmt = db.prepare(`
        UPDATE sgpa_entries 
        SET subjectId = ?, midSem = ?, assignment = ?, lab = ?, endSem = ?, total = ?, grade = ?, gradePoints = ?
        WHERE id = ?
      `);
      updateStmt.run(subjectId, midSem, assignment, lab, endSem, total, grade, gradePoints, id);
    } else {
      const insertStmt = db.prepare(`
        INSERT INTO sgpa_entries 
        (id, subjectId, midSem, assignment, lab, endSem, total, grade, gradePoints)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      insertStmt.run(id, subjectId, midSem, assignment, lab, endSem, total, grade, gradePoints);
    }
    
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete SGPA entry
router.delete('/sgpa/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM sgpa_entries WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Calculate current SGPA
router.get('/sgpa/calculate/current', (req, res) => {
  try {
    const stmt = db.prepare('SELECT gradePoints FROM sgpa_entries');
    const entries = stmt.all();
    
    if (entries.length === 0) {
      return res.json({ sgpa: 0, count: 0 });
    }
    
    const totalPoints = entries.reduce((sum, e) => sum + e.gradePoints, 0);
    const sgpa = totalPoints / entries.length;
    
    res.json({ sgpa: parseFloat(sgpa.toFixed(2)), count: entries.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all daily goals
router.get('/goals', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM daily_goals ORDER BY date DESC');
    const goals = stmt.all();
    res.json(goals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get daily goals for a specific date
router.get('/goals/:date', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM daily_goals WHERE date = ?');
    const goals = stmt.all(req.params.date);
    res.json(goals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create daily goal
router.post('/goals', (req, res) => {
  try {
    const { id, date, goalDescription, targetHours } = req.body;
    const stmt = db.prepare(`
      INSERT INTO daily_goals 
      (id, date, goalDescription, targetHours)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(id, date, goalDescription, targetHours);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete daily goal
router.put('/goals/:id', (req, res) => {
  try {
    const { completed } = req.body;
    const stmt = db.prepare('UPDATE daily_goals SET completed = ? WHERE id = ?');
    stmt.run(completed ? 1 : 0, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete daily goal
router.delete('/goals/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM daily_goals WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get or initialize app state
router.get('/state', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM app_state WHERE id = ?');
    let state = stmt.get('app-state');
    
    if (!state) {
      const insertStmt = db.prepare(`
        INSERT INTO app_state (id, currentStreak)
        VALUES (?, ?)
      `);
      insertStmt.run('app-state', 0);
      state = { id: 'app-state', lastStudyDate: null, currentStreak: 0, motivationalQuote: '' };
    }
    
    res.json(state);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update app state
router.put('/state', (req, res) => {
  try {
    const { lastStudyDate, currentStreak, motivationalQuote } = req.body;
    const stmt = db.prepare(`
      UPDATE app_state 
      SET lastStudyDate = ?, currentStreak = ?, motivationalQuote = ?
      WHERE id = ?
    `);
    stmt.run(lastStudyDate, currentStreak, motivationalQuote, 'app-state');
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
