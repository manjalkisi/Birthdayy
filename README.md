# 🎂 Birthday Website

A beautiful, romantic birthday website built with React + Tailwind CSS + Express + Supabase.

---

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
# Edit .env with your Supabase credentials
npm start
```

Backend runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## ⚙️ Configuration

### Supabase (Guestbook)

1. Create a [Supabase](https://supabase.com) project.
2. Run this SQL in the Supabase SQL editor:

```sql
create table messages (
  id bigserial primary key,
  name text not null,
  message text not null,
  created_at timestamp with time zone default now()
);

-- Allow public read/write (for guestbook)
alter table messages enable row level security;
create policy "Allow all" on messages for all using (true);
```

3. Update `backend/.env`:
```
SUPABASE_URL=your_project_url
SUPABASE_KEY=your_anon_key
```

### Music Player

Place your romantic `.mp3` file at:
```
frontend/public/music/song.mp3
```

### Photos

Edit `frontend/src/components/PhotoGallery.jsx` and replace the `src: null` values in the `photos` array with your actual image paths or URLs.

---

## 📁 Project Structure

```
birthday/
├── backend/
│   ├── services/supabase.js
│   ├── server.js
│   └── .env
└── frontend/
    ├── public/music/
    └── src/
        ├── components/
        │   ├── LoadingScreen.jsx
        │   ├── Hero.jsx
        │   ├── FloatingElements.jsx
        │   ├── HappyBirthday.jsx
        │   ├── MemoryTimeline.jsx
        │   ├── PhotoGallery.jsx
        │   ├── ReasonsWhy.jsx
        │   ├── Countdown.jsx
        │   ├── LoveLetter.jsx
        │   ├── MusicPlayer.jsx
        │   ├── DigitalGift.jsx
        │   └── Guestbook.jsx
        └── App.jsx
```
