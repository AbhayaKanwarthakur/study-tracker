# ⚡ Copy-Paste Quick Commands

## To Start the App

```powershell
cd "C:\Users\HP\OneDrive\Desktop\New folder"
npm run dev
```

Then open: **http://localhost:3001/**

---

## To Stop the App

```powershell
Ctrl + C
```

(Then press `Y` if prompted)

---

## Verify Data is Saved

1. **Add some data** (study session, revision, etc.)
2. **Stop the app**: `Ctrl + C`
3. **Start again**: `npm run dev`
4. **Check** - Your data is still there! ✅

---

## If Port 3001 is Busy

Your app might use port 3002, 3003, etc. Look for this in the terminal:
```
➜  Local:   http://localhost:3001/
```

Open that URL instead.

---

## Database File Location

All your data is here (automatically):
```
C:\Users\HP\OneDrive\Desktop\New folder\server\db\semester3.db
```

This file is saved even after you close the app.

---

## Reset Everything (Start Fresh)

```powershell
# Delete database
Remove-Item "C:\Users\HP\OneDrive\Desktop\New folder\server\db\semester3.db"

# Start app
npm run dev
```

New empty database will be created.

---

## Data Persistence Explained

| Action | Data Saved? | Where? |
|--------|-----------|--------|
| Add study session | ✅ Yes | Database + LocalStorage |
| Close browser tab | ✅ Yes | Database (still on server) |
| Stop backend (Ctrl+C) | ✅ Yes | Database file on disk |
| Restart computer | ✅ Yes | Database file persists |
| Close PowerShell | ✅ Yes | Database file persists |

**TL;DR: Close the app anytime. Data is always saved. No manual save needed.**

---

## Common Issues

### "Port 3001 in use"
Port assigned automatically to 3002, 3003, etc. Check terminal for correct port.

### "Cannot find module"
Run: `npm install`

### Data not showing after restart
Make sure backend is running (see port 5000 message in terminal).

---

## That's It!

**Your app automatically saves all data to a local database.**

- No manual save button needed
- Data persists across restarts
- Everything works offline (no internet needed)
- Data stored locally on your computer

Enjoy! 🎉
