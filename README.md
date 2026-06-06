# Semester 3 Command Center 🎓

A modern, responsive academic dashboard web application designed to help CSE AI/ML students achieve a 10 SGPA through comprehensive tracking of syllabus completion, study hours, problem-solving, revision, labs, and daily productivity.

## Features 🚀

### 1. **Dashboard Home**
- Total study hours this week
- Current study streak
- Subjects progress overview
- Daily goals
- Upcoming revision targets
- Productivity score

### 2. **Subject Tracker**
- Track 10 subjects (Theory & Lab)
- Syllabus completion percentage per subject
- Topics completed/remaining
- Revision status
- Problems solved
- Subject-wise performance overview

### 3. **Syllabus Management**
- Pre-loaded Semester 3 syllabus with chapters and topics
- Topic status tracking (Not Started, In Progress, Completed, Revised Once, Revised Twice)
- Visual progress bars
- Topic-level notes

### 4. **Daily Study Logger**
- Log date, subject, topic, hours studied, problems solved, notes
- Automatic calculation of daily/weekly/monthly study hours
- View all study sessions with filters

### 5. **Revision System**
- Spaced repetition with 3 levels (Revision 1, 2, 3)
- Schedule revisions with due dates
- Track overdue revisions
- Mark revisions as complete

### 6. **Problem Solving Tracker**
- Track problems solved per subject/topic
- Accuracy percentage tracking
- Difficulty levels (Easy, Medium, Hard)
- Charts showing problem distribution

### 7. **Lab Tracker**
- Track Java Lab, Unix Lab, DBMS Lab, Competitive Programming
- Monitor experiment number, status, viva preparation, record completion
- Progress tracking with percentages

### 8. **Analytics**
- Study heatmap (GitHub-style)
- Weekly productivity charts
- Subject-wise time distribution
- Monthly performance reports
- Study trends visualization

### 9. **SGPA Planner**
- Enter marks for all subjects (Mid-sem, Assignment, Lab, End-sem)
- Automatic SGPA calculation
- Grade estimation
- What's needed to achieve 10 SGPA suggestions

### 10. **Weekly Review**
- Day-by-day breakdown
- Weekly highlights and achievements
- Subject performance summary
- Goal tracking
- Export weekly report to CSV
- Weekly reflection insights

### 11. **Additional Features**
- Dark mode support
- Mobile responsive design
- Local storage persistence (no backend required)
- Daily motivational quotes
- Study streak counter
- Data export to CSV
- Professional student dashboard UI

## Pre-loaded Subjects

### Theory Subjects
1. Mathematical Foundations for AI & DS (Linear Algebra, Calculus, Probability & Statistics)
2. Theory of Computation (Fundamentals, Finite Automata, Regular Languages, CFG)
3. Data Structures (Arrays, Linked Lists, Stack, Queue, Trees, Graphs, etc.)
4. DBMS (Introduction, Architecture, ER Model, SQL, Normalization, etc.)
5. Computational Fundamentals for Optimization (Linear Programming, Simplex Method, etc.)
6. Economics (Demand & Supply, Market Structures, etc.)

### Lab Subjects
1. Java Lab (11 topics)
2. Unix Lab (8 topics)
3. DBMS Lab (7 topics)
4. Competitive Programming (10 topics)

## Tech Stack 🛠️

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Zustand
- **Charts**: Recharts
- **Date Utilities**: date-fns
- **Icons**: Lucide React
- **Storage**: Browser Local Storage

## Project Structure 📁

```
semester-3-command-center/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── Common.tsx            # Reusable components (Card, Button, etc.)
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── SubjectTracker.tsx
│   │   ├── SyllabusManagement.tsx
│   │   ├── StudyLogger.tsx
│   │   ├── RevisionSystem.tsx
│   │   ├── ProblemSolver.tsx
│   │   ├── LabTracker.tsx
│   │   ├── Analytics.tsx
│   │   ├── SGPAPlanner.tsx
│   │   └── WeeklyReview.tsx
│   ├── store/
│   │   └── store.ts             # Zustand state management
│   ├── data/
│   │   └── syllabusData.ts       # Pre-loaded syllabus structure
│   ├── utils/
│   │   └── calculations.ts       # Utility functions
│   ├── types.ts                  # TypeScript interfaces
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Tailwind styles
├── index.html                    # HTML template
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Installation & Setup 🔧

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## How to Use 📖

### Getting Started
1. Open the application in your browser
2. Browse through the pre-loaded syllabuses for all 10 subjects
3. Start logging your study sessions in the "Study Logger"
4. Track topic completion in "Syllabus Management"
5. Monitor your progress through the "Dashboard" and "Analytics"

### Key Workflows

**Tracking Study Progress:**
1. Go to Study Logger
2. Select subject, topic, enter hours and problems solved
3. Add optional notes
4. View daily/weekly/monthly statistics

**Managing Revisions:**
1. Go to Revision System
2. Schedule revisions with due dates
3. Choose revision level (1, 2, or 3)
4. Mark completed revisions
5. Monitor overdue items

**Calculating SGPA:**
1. Go to SGPA Planner
2. Enter marks for each subject (mid-sem, assignment, lab, end-sem)
3. View calculated SGPA and grade
4. See suggestions for achieving 10 SGPA

**Analyzing Performance:**
1. Visit Analytics for comprehensive insights
2. View study trends over time
3. Check subject-wise time distribution
4. Review study heatmap

**Weekly Reviews:**
1. Access Weekly Review page
2. View day-by-day breakdown
3. Check highlights and achievements
4. Export report to CSV

## Data Persistence 💾

All data is automatically saved to browser's Local Storage:
- Every action (add, update, delete) is immediately persisted
- Data survives browser refresh
- Clearing browser cache will reset all data

To export your data:
- Use the "Export Weekly Report" button in Weekly Review
- Choose "Export data to CSV" from any data view

## Customization 🎨

### Dark Mode
- Toggle dark mode using the moon/sun icon in the top-right corner
- Preference is saved to local storage

### Color Scheme
Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  primary: { /* ... */ }
}
```

### Adding New Subjects
Edit `src/data/syllabusData.ts` to add new subjects to the pre-loaded structure.

## Tips for Success 🎯

1. **Set Daily Goals**: Use the study logger to maintain consistency
2. **Schedule Revisions**: Use the revision system to space out learning
3. **Track Problems**: Log problems solved to measure practical progress
4. **Review Weekly**: Use weekly review to reflect on progress
5. **Monitor SGPA**: Track marks in SGPA planner to stay on target
6. **Maintain Streak**: Try to study every day to build momentum

## SGPA Calculation Formula 📊

```
Subject Total = (Mid-sem × 0.15) + (Assignment × 0.10) + 
                (Lab × 0.25) + (End-sem × 0.50)

Grade Points:
- 90+  = O (10 points)
- 80-89 = A+ (9 points)
- 70-79 = A (8 points)
- 60-69 = B+ (7 points)
- 50-59 = B (6 points)
- 40-49 = C (5 points)
- <40  = F (0 points)

SGPA = Sum of Grade Points / Number of Subjects
```

## Browser Compatibility ✅

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance 🚀

- Optimized React components
- Efficient state management with Zustand
- Responsive Tailwind CSS
- Fast development with Vite

## Future Enhancements 🔮

- Backend API integration for cloud sync
- Multi-device synchronization
- Collaborative study features
- AI-powered recommendations
- Mobile app version
- Social features (share progress, leaderboards)

## License 📝

This project is open source and available for educational use.

## Support 💬

For issues or feature requests, please create an issue in the repository.

---

**Happy Studying! Achieve that 10 SGPA! 🌟**

Remember: Consistency beats intensity. Study a little every day, and you'll reach your goals!
