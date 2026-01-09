# Best Canvas Ever

A simple notes app MVP that allows you to edit notes and share with friends. Change text colors, insert content - think like a canvas app, built for non-designers and fast movers.

## 🚀 Tech Stack (MVP)

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **UI**: React 18+ with Tailwind CSS
- **Storage**: localStorage (MVP) - upgrade to database later
- **Deployment**: Vercel (one-click deploy)

## 📁 Project Structure

```
best-canvas-ever/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Editor.tsx        # Main editor component
│   └── ColorPicker.tsx   # Text color picker
├── lib/                   # Utilities
│   └── storage.ts        # localStorage helpers
└── types/                 # TypeScript types
```

## 🛠️ Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start dev server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

That's it! No database setup, no auth config - just start coding.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 MVP Features

- ✅ Rich text editor with color picker
- ✅ Save notes to localStorage
- ✅ Share notes via URL (query params)
- ✅ Simple, fast, no setup required

## 🔌 Future Enhancements (Post-MVP)

- [ ] Database integration (Prisma + PostgreSQL)
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] Export functionality
- [ ] Note organization (folders, tags)

## 📚 Code Organization

- Keep components simple and focused
- Use TypeScript for type safety
- Store data in localStorage for MVP
- Add features incrementally

## 🚀 Deployment

Deploy to Vercel in one click:
1. Push to GitHub
2. Import project in Vercel
3. Deploy!

No environment variables needed for MVP.
