# How to Run the App Locally from PowerShell

## Quick Start (Simplest Way)

### Step 1: Open PowerShell
- Press `Windows Key + R`
- Type `powershell`
- Press Enter

### Step 2: Navigate to the Project
```powershell
cd "C:\Users\HP\OneDrive\Desktop\New folder"
```

### Step 3: Start the Application
```powershell
npm run dev
```

That's it! You should see:
```
[0] ✅ Database initialized successfully
[0] 🚀 Server running on http://localhost:5000
[0] 📊 Database: semester3.db
[1] ➜  Local:   http://localhost:3001/
```

### Step 4: Open in Browser
- Click the link: `http://localhost:3001/`
- Or manually open browser and go to `http://localhost:3001`

---

## Understanding the Setup

### What's Running?
When you run `npm run dev`, **two servers start**:

| Server | Port | Purpose |
|--------|------|---------|
| **Backend (Express)** | 5000 | Database API |
| **Frontend (Vite)** | 3001 | React app |

### How Data is Saved ✅

Your progress is saved **automatically** in three ways:

1. **SQLite Database** (Primary)
   - Saved to: `server/db/semester3.db`
   - Persists when you close the app
   - Persists across browser refreshes

2. **Browser LocalStorage** (Fallback)
   - Cached in browser
   - Quick access
   - Also persists across refreshes

3. **Auto-Save**
   - Every action (add session, update topic, etc.) saves immediately
   - No manual save button needed

---

## Stopping the App

### Method 1: Press Ctrl+C
```powershell
# In PowerShell where npm is running:
Ctrl + C

# Confirm with 'Y' if prompted
Y
```

### Method 2: Close the PowerShell Window
- Just close the terminal
- All changes are already saved to database

---

## Verifying Data is Saved

### Check 1: Add a Study Session
1. Open app at `http://localhost:3001`
2. Go to **Study Logger**
3. Fill in a session and click "Add Session"
4. You should see it in the Recent Sessions list

### Check 2: Close and Reopen
1. Add a study session
2. Stop the app: `Ctrl + C`
3. Start it again: `npm run dev`
4. Go to Study Logger
5. **Your session is still there!** ✅

### Check 3: Restart Computer
1. Add data to the app
2. Restart your computer
3. Run `npm run dev` again
4. **All your data is preserved!** ✅

---

## Common Commands

### Start Development Server
```powershell
npm run dev
```

### Start Only Backend (Database)
```powershell
npm run dev:backend
```

### Start Only Frontend (React)
```powershell
npm run dev:frontend
```

### Stop All Servers
```powershell
Ctrl + C
```

---

## Where is Data Stored?

### Database File
```
C:\Users\HP\OneDrive\Desktop\New folder\server\db\semester3.db
```

This file contains:
- All study sessions
- All revisions
- All problems solved
- All lab records
- All SGPA entries
- All daily goals
- All syllabus progress

### View Database (Optional)
To see what's in the database:
```powershell
# Install SQLite CLI (if not installed)
choco install sqlite -y

# Then query:
sqlite3 server/db/semester3.db "SELECT COUNT(*) as total_sessions FROM study_sessions;"
```

---

## Troubleshooting

### Issue: "Port already in use"
**Error:** `Port 3001 is in use, trying another one...`

**Solution:** Close other apps using the port or edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Then edit `server/.env`:
```
PORT=5000
```

### Issue: "npm not found"
**Error:** `npm : The term 'npm' is not recognized`

**Solution:** 
1. Install Node.js from https://nodejs.org/
2. Restart PowerShell
3. Try again: `npm --version`

### Issue: "Cannot find module 'express'"
**Error:** `Cannot find module 'express'`

**Solution:** Install dependencies first:
```powershell
npm install
```

### Issue: Data not saving
**Check:**
1. Is backend running? (should see `🚀 Server running on http://localhost:5000`)
2. Are you using `useAPIStore`? (not `useStore`)
3. Check browser console (F12) for errors

---

## What Happens When You Close the App?

### Scenario 1: Close PowerShell
```
✅ All data is saved to database
✅ You can restart and retrieve it
✅ No data loss
```

### Scenario 2: Close Browser Tab
```
✅ All data is saved to database
✅ Backend is still running
✅ Open the URL again: data is there
```

### Scenario 3: Stop Backend (Ctrl+C)
```
✅ All data is saved to database
✅ Frontend won't work (needs backend)
✅ Restart backend to reconnect
```

### Scenario 4: Restart Computer
```
✅ All data is saved to database file
✅ Database file is on disk
✅ Run app again and all data returns
```

---

## Quick Reference Card

### Run the App
```powershell
cd "C:\Users\HP\OneDrive\Desktop\New folder"
npm run dev
```

### Open in Browser
```
http://localhost:3001/
```

### Stop the App
```powershell
Ctrl + C
Y (if prompted)
```

### Verify Data Saved
1. Add study session
2. Stop app (Ctrl + C)
3. Start app (npm run dev)
4. Data still there = ✅ Success

### Check Database
```powershell
sqlite3 server/db/semester3.db ".tables"
```

---

## Data Persistence Flow

```
You add a study session
    ↓
React component calls API
    ↓
Backend receives request
    ↓
SQLite database saves data
    ↓
Database file updated (semester3.db)
    ↓
Response sent to browser
    ↓
✅ Data is PERSISTED - Even if you close app now, data is safe!
```

---

## Advanced: Manual Database Backup

### Backup Your Data
```powershell
# Create a backup
Copy-Item "server/db/semester3.db" "server/db/semester3_backup.db"
```

### Restore from Backup
```powershell
# If database corrupted, restore:
Copy-Item "server/db/semester3_backup.db" "server/db/semester3.db"
```

---

## Tips for Best Performance

1. ✅ Keep both servers running (backend + frontend)
2. ✅ Don't close PowerShell while using the app
3. ✅ Use `npm run dev` (runs both together)
4. ✅ Close unused browser tabs to save RAM
5. ✅ Back up `server/db/semester3.db` regularly

---

## Need Help?

### Check Logs
Look at PowerShell output for errors when you start the app.

### Restart Everything
```powershell
# Stop current app
Ctrl + C

# Kill any lingering processes
taskkill /F /IM node.exe

# Start fresh
npm run dev
```

### Clear Everything and Start Fresh
```powershell
# Stop app
Ctrl + C

# Delete database
Remove-Item "server/db/semester3.db"

# Start app (new database created)
npm run dev
```

---

**🚀 Your app is ready! Start with: `npm run dev`**

Data saves automatically. No manual saving needed. Close the app anytime - your progress is safe in the database!
