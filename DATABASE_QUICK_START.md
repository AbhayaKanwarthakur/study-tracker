# Database Integration - Quick Start ⚡

## What's New?

Your Semester 3 Command Center now has a **SQLite database backend** with Express.js API!

### Key Features Added:
✅ **Persistent Storage** - Data saved to database instead of just localStorage  
✅ **Express API** - RESTful backend at `http://localhost:5000/api`  
✅ **SQLite Database** - Located at `server/db/semester3.db`  
✅ **Data Migration** - Migrate existing localStorage data to database  
✅ **Dual Mode** - Use both database (new) or localStorage (original)  

## Getting Started

### Run the Application

```bash
# Start both backend and frontend
npm run dev
```

This opens:
- **Frontend**: http://localhost:3001 (or 3000 if available)
- **Backend API**: http://localhost:5000/api

### Run Only Frontend (LocalStorage)

```bash
npm run dev:frontend
```

### Run Only Backend

```bash
npm run dev:backend
```

## Project Structure

```
semester-3-command-center/
├── server/                 # Express backend
│   ├── db/
│   │   ├── init.js        # Database schema
│   │   └── semester3.db   # SQLite database (auto-created)
│   ├── routes/
│   │   ├── subjects.js    # Subject endpoints
│   │   ├── tracking.js    # Sessions, revisions, problems, labs
│   │   └── planning.js    # SGPA, goals, app state
│   ├── .env               # Backend config
│   └── index.js           # Main server
├── src/
│   ├── api/
│   │   └── client.ts      # API client for React
│   ├── store/
│   │   ├── store.ts       # Original localStorage store
│   │   └── api-store.ts   # New database-connected store
│   └── ...
├── .env                   # Frontend config
└── package.json
```

## Using the Database Store

### Option 1: Database Store (Recommended)

```typescript
import { useAPIStore } from '../store/api-store';

export function MyComponent() {
  const { addStudySession, studySessions } = useAPIStore();

  const handleAdd = async () => {
    await addStudySession({
      date: '2026-06-06',
      subjectId: 'subj-1',
      topicId: 'topic-1',
      hours: 2,
      problemsSolved: 5,
      notes: 'Studied linear algebra'
    });
  };

  return (
    <div>
      <button onClick={handleAdd}>Add Session</button>
      {studySessions.map(s => <div key={s.id}>{s.notes}</div>)}
    </div>
  );
}
```

### Option 2: Original LocalStorage Store

```typescript
import { useStore } from '../store/store';

// Same API, uses browser LocalStorage
const { addStudySession } = useStore();
```

## Key API Endpoints

**Health Check**
```
GET /api/health
```

**Subjects**
```
GET /api/subjects
POST /api/subjects
PUT /api/subjects/:id
DELETE /api/subjects/:id
```

**Study Sessions**
```
GET /api/sessions
POST /api/sessions
DELETE /api/sessions/:id
```

**Revisions**
```
GET /api/revisions
POST /api/revisions
PUT /api/revisions/:id
DELETE /api/revisions/:id
```

**And more...** See [DATABASE.md](DATABASE.md) for complete API documentation

## Data Migration

### Migrate Existing Data

If you had data in LocalStorage before, migrate it to database:

```typescript
import { useAPIStore } from '../store/api-store';

export function MigrationButton() {
  const { migrateFromLocalStorage } = useAPIStore();

  const handleMigrate = async () => {
    await migrateFromLocalStorage();
    alert('Data migrated!');
  };

  return <button onClick={handleMigrate}>Migrate to Database</button>;
}
```

## Database Schema

10 Tables Created Automatically:
- **subjects** - Subject metadata
- **chapters** - Chapter organization  
- **topics** - Topics with tracking
- **study_sessions** - Study logs
- **revision_tasks** - Spaced repetition
- **problem_records** - Problem solving
- **lab_records** - Lab experiments
- **sgpa_entries** - Grade tracking
- **daily_goals** - Daily objectives
- **app_state** - Streak, quotes, metadata

## Configuration

### Backend Port (Default: 5000)
Edit `server/.env`:
```
PORT=5000
```

### Frontend API URL
Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

**Port 5000 in use?**
```
VITE_API_URL=http://localhost:8000/api  # Change to your port
PORT=8000  # in server/.env
```

**API not connecting?**
1. Ensure backend is running: `npm run dev:backend`
2. Check browser console (F12) for errors
3. Verify `VITE_API_URL` in `.env`

**Lost data?**
- Make sure you're using `useAPIStore`
- Check if backend is running
- Try migrating from localStorage

## Database File

SQLite database file: `server/db/semester3.db`

To reset:
```bash
# Stop the server
# Delete the file
rm server/db/semester3.db
# Restart - fresh database will be created
npm run dev
```

## Performance Tips

1. ✅ Database operations are async - always `await`
2. ✅ Use `useAPIStore` for persistent data
3. ✅ Backend handles all data validation
4. ✅ Database auto-initializes on startup

## API Response Format

All endpoints return JSON:

**Success:**
```json
{
  "success": true,
  "id": "session-123456",
  "message": "Optional message"
}
```

**Error:**
```json
{
  "error": "Error description"
}
```

## Next Steps

1. ✅ Application running with database
2. ✅ Start logging study sessions
3. ✅ Verify data persists across refreshes
4. ✅ Check `server/db/semester3.db` for stored data

## Production Deployment

For production:
1. Use PostgreSQL instead of SQLite
2. Deploy backend on server (Heroku, Railway, etc.)
3. Deploy frontend on CDN (Netlify, Vercel)
4. Update `VITE_API_URL` to production API endpoint

See [DATABASE.md](DATABASE.md) for detailed deployment guide.

---

**🎉 Your app now has a real database backend!**

Questions? Check [DATABASE.md](DATABASE.md) for comprehensive documentation.
