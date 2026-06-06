# Database Integration Guide

## Overview

The Semester 3 Command Center now supports SQLite database storage through a Node.js Express backend. This provides:

- **Persistent data storage** beyond browser session
- **Multi-device sync** capability (if extended with backend cloud storage)
- **Better data integrity** with database constraints
- **Advanced querying** capabilities
- **Scalability** for future features

## Architecture

### Backend (Node.js + Express)
- **Port**: 5000 (configurable via `.env`)
- **Database**: SQLite (`server/db/semester3.db`)
- **API**: RESTful endpoints at `/api/*`

### Frontend (React + Zustand)
- **Port**: 3000 (via Vite)
- **State Management**: Zustand with API integration
- **API Client**: `src/api/client.ts`
- **Store Options**:
  - `useStore` - Original localStorage-only store
  - `useAPIStore` - New API-integrated store

### Database Schema

#### Tables
1. **subjects** - Subject metadata
2. **chapters** - Chapters within subjects
3. **topics** - Topics with tracking data
4. **study_sessions** - Daily study logs
5. **revision_tasks** - Spaced repetition tasks
6. **problem_records** - Problem-solving logs
7. **lab_records** - Lab experiment tracking
8. **sgpa_entries** - SGPA calculations
9. **daily_goals** - Daily goal tracking
10. **app_state** - Application metadata (streak, quotes, etc.)

## Getting Started

### Option 1: Run with Database (Recommended)

1. **Start both backend and frontend**:
   ```bash
   npm run dev
   ```
   This runs:
   - Backend server on `http://localhost:5000`
   - Frontend on `http://localhost:3000`

2. **View in browser**:
   - Open `http://localhost:3000`
   - The app automatically connects to the backend

### Option 2: Run Frontend Only (LocalStorage)

```bash
npm run dev:frontend
```
- Uses browser LocalStorage (original behavior)
- Useful for quick testing without database

### Option 3: Run Backend Only

```bash
npm run dev:backend
```
- Backend API only, for testing or development
- API available at `http://localhost:5000/api`

## Usage in React Components

### Using the API Store

```typescript
import { useAPIStore } from '../store/api-store';

export function MyComponent() {
  const { addStudySession, studySessions } = useAPIStore();

  const handleAddSession = async () => {
    await addStudySession({
      date: '2026-06-06',
      subjectId: 'subj-1',
      topicId: 'topic-1',
      hours: 2,
      problemsSolved: 5,
      notes: 'Studied linear algebra',
    });
  };

  return (
    <div>
      <button onClick={handleAddSession}>Add Session</button>
      <p>Sessions: {studySessions.length}</p>
    </div>
  );
}
```

### Using the Original LocalStorage Store

```typescript
import { useStore } from '../store/store';

export function MyComponent() {
  const { addStudySession, studySessions } = useStore();
  // Same API, but uses localStorage
}
```

## API Endpoints

### Subjects
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:id` - Get subject by ID
- `POST /api/subjects` - Create subject
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### Study Sessions
- `GET /api/sessions` - Get all sessions
- `POST /api/sessions` - Create session
- `DELETE /api/sessions/:id` - Delete session

### Revisions
- `GET /api/revisions` - Get all revisions
- `POST /api/revisions` - Create revision
- `PUT /api/revisions/:id` - Update revision
- `DELETE /api/revisions/:id` - Delete revision

### Problems
- `GET /api/problems` - Get all records
- `POST /api/problems` - Create record
- `DELETE /api/problems/:id` - Delete record

### Labs
- `GET /api/labs` - Get all records
- `POST /api/labs` - Create record
- `PUT /api/labs/:id` - Update record
- `DELETE /api/labs/:id` - Delete record

### SGPA
- `GET /api/sgpa` - Get all entries
- `POST /api/sgpa` - Create/update entry
- `DELETE /api/sgpa/:id` - Delete entry
- `GET /api/sgpa/calculate/current` - Calculate current SGPA

### Daily Goals
- `GET /api/goals` - Get all goals
- `GET /api/goals/:date` - Get goals for date
- `POST /api/goals` - Create goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

### Migration & Export
- `POST /api/migrate` - Migrate data from localStorage to database
- `GET /api/export` - Export all database data
- `GET /api/health` - Health check endpoint

## Data Migration

### Migrate Existing LocalStorage Data

```typescript
import { useAPIStore } from '../store/api-store';

export function MigrationButton() {
  const { migrateFromLocalStorage } = useAPIStore();

  const handleMigrate = async () => {
    await migrateFromLocalStorage();
    alert('Data migrated successfully!');
  };

  return <button onClick={handleMigrate}>Migrate Data to Database</button>;
}
```

This will:
1. Read all data from browser LocalStorage
2. Send it to the backend
3. Insert into SQLite database
4. Maintain all relationships and timestamps

## Configuration

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Change API Port
1. Update `server/.env`: `PORT=8000`
2. Update `src/.env`: `VITE_API_URL=http://localhost:8000/api`
3. Restart development server

## Switching Between Stores

### To use API Store (database):
```typescript
import { useAPIStore } from '../store/api-store';

// In your component:
const store = useAPIStore();
```

### To use LocalStorage Store:
```typescript
import { useStore } from '../store/store';

// In your component:
const store = useStore();
```

## Database File Location

SQLite database file: `server/db/semester3.db`

To reset database:
1. Stop the server
2. Delete `server/db/semester3.db`
3. Restart the server (it will recreate empty database)

## Backend Database Queries

To directly query the database using SQLite CLI:

```bash
sqlite3 server/db/semester3.db

# Example queries:
SELECT * FROM subjects;
SELECT COUNT(*) as total_sessions FROM study_sessions;
SELECT * FROM topics WHERE status = 'completed';
```

## Troubleshooting

### API Connection Issues

1. **"Cannot connect to API" error**
   - Ensure backend is running: `npm run dev:backend`
   - Check if port 5000 is available
   - Verify `VITE_API_URL` in `.env`

2. **CORS errors**
   - Backend should allow CORS automatically
   - Check backend console for errors

3. **Database locked error**
   - Close all SQLite connections
   - Restart the server

### Data Issues

1. **Data not persisting**
   - Ensure API store is being used
   - Check network tab in browser dev tools
   - Verify API endpoints are responding

2. **Lost data after restart**
   - Check if data is in SQLite database: `sqlite3 server/db/semester3.db "SELECT COUNT(*) FROM topics;"`
   - May need to migrate from localStorage

## Production Deployment

For production deployment:

1. **Use a real database** (PostgreSQL recommended):
   ```bash
   npm install pg
   ```

2. **Update backend database driver** in `server/db/init.js`

3. **Use environment variables** for database credentials

4. **Deploy backend** and **frontend separately**:
   - Backend on server (e.g., Heroku, Railway)
   - Frontend on CDN (e.g., Netlify, Vercel)

5. **Update VITE_API_URL** to production backend URL

## Monitoring

View server logs:
```bash
npm run dev:backend
# or
npm run dev  # Shows both server and frontend logs
```

Database size:
```bash
sqlite3 server/db/semester3.db "SELECT page_count * page_size as size FROM pragma_page_count(), pragma_page_size();"
```

## Performance Tips

1. **Use indexes** for frequently queried fields
2. **Archive old study sessions** monthly
3. **Monitor database file size** (`server/db/semester3.db`)
4. **Use batching** for bulk inserts
5. **Enable query caching** in production

## Future Enhancements

- [ ] Cloud synchronization (sync between devices)
- [ ] Real-time updates with WebSockets
- [ ] Backup and restore functionality
- [ ] Data analytics and reporting
- [ ] Collaborative features
- [ ] Mobile app with database sync
- [ ] PostgreSQL migration for production
- [ ] Automated backups

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review backend logs: `npm run dev:backend`
3. Check browser console (F12)
4. Verify database integrity: `sqlite3 server/db/semester3.db ".tables"`
