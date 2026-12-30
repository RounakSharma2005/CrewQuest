
# CREWQUEST 🏃‍♂️

### Every rep moves us forward.

CrewQuest is a collaborative fitness application designed to help beginners build consistent exercise habits with the support of friends.

Instead of focusing on individual competition, CrewQuest makes fitness a shared journey. Friends complete small workouts, contribute to a common adventure map, exchange fun fitness dares, and encourage each other to return after taking a break.

**Small efforts count. Progress is better when shared.**

![CrewQuest Preview](src/assets/hero.png)

## 🌟 What Problem Does CrewQuest Solve?

Starting a fitness routine is easy, but maintaining consistency can be difficult, especially for beginners.

People often lose motivation because:
- They feel overwhelmed by demanding workout routines.
- Exercising alone can become boring.
- Missing a few days makes it difficult to restart.
- Traditional fitness apps often emphasize individual statistics and competition.

CrewQuest addresses these problems through short workouts, cooperative progress, friendly challenges, and a supportive environment.

## 🚀 Key Features

### 1. Today's Move
Choose a workout based on how much time you have:
- **2-Minute Busy Day:** Quick movement for busy days.
- **5-Minute Quick Move:** A short workout to stay active.
- **15-Minute Normal Day:** A more structured workout.
- **30, 45 and 60-Minute Sessions:** Longer workout options.

Each workout includes predefined exercises and simple instructions. Even a short session contributes to your crew's progress.

### 2. Shared Adventure Map
- Completed workouts contribute steps to a shared crew journey.
- The crew unlocks destinations as collective progress increases.
- Everyone contributes towards the same goal.
- No individual leaderboard or pressure to outperform friends.

**Contribution rule:**
- 1 completed repetition = 1 step.
- Every 3 seconds of a completed timed hold = 1 step.

### 3. Dare Cards
Make workouts more engaging with friendly challenges.

- Send workout dares to crew members.
- Receive challenges from friends.
- Accept, complete, or skip challenges.
- Track challenge status across crew members.

### 4. Comeback Camp
Taking a break shouldn't mean starting over.

- A dedicated comeback experience encourages users to return.
- Includes a short 2-minute comeback activity.
- Friends can send supportive welcome-back notes.
- Previous crew progress is preserved.

A preview mode allows users to experience the comeback flow without waiting for three days of inactivity.

### 5. Crew Creation & Joining
- Create a crew with a custom name.
- Invite friends using a shareable crew link.
- Join an existing crew using an invitation code.
- Choose a nickname when joining.
- Anonymous authentication works behind the scenes, so users don't need a visible signup process.

### 6. Shared Progress & Persistence
- Workout contributions are stored in Supabase.
- Crew members can view shared progress.
- Dares and welcome notes are stored and accessible across members.
- Data persists across browser refreshes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive UI |
| React Router | Client-side navigation |
| Supabase | Database, backend services and anonymous authentication |
| PostgreSQL | Persistent application data |
| Lucide React | Icons |
| Git & GitHub | Version control and source code management |
| Vercel | Frontend deployment |

## 🎨 Design Philosophy

CrewQuest follows a mobile-first design approach.

- Dark interface for a focused experience.
- Lime green accent colour for motivation and progress.
- Simple navigation and clear actions.
- Beginner-friendly workout choices.
- Encouraging language instead of guilt or pressure.

**Core message:** Every little effort counts. Start where you are.

## 🏗️ Project Structure

```text
CrewQuest/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── BottomNav.jsx
│   ├── lib/
│   │   ├── auth.js
│   │   ├── crewService.js
│   │   ├── dareservice.js
│   │   └── supabase.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Map.jsx
│   │   ├── Dares.jsx
│   │   ├── Comeback.jsx
│   │   ├── CrewSetup.jsx
│   │   └── Profile.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## ⚙️ Run Locally

### Prerequisites
- Node.js and npm
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/RounakSharma2005/CrewQuest.git
cd CrewQuest
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Use your own Supabase project credentials. Never expose your service-role key.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

## 🔮 Future Improvements

Potential improvements beyond the current MVP:

- Smarter personalized workout recommendations.
- Camera-based exercise form guidance.
- Expanded crew challenges and group activities.
- Weekly crew roles and shared journey summaries.
- Push notifications and activity reminders.
- More detailed progress analytics.

## 💡 Product Philosophy

CrewQuest is built around a simple idea:

**Fitness should feel less like a competition and more like a journey friends take together.**

You don't need to do everything. You just need to take the next step.

---

**Built with ❤️ for people who want to move forward together.**

GitHub: [RounakSharma2005](https://github.com/RounakSharma2005)
