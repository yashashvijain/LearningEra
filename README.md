# Lingoverse

**Learn languages by building them.** Lingoverse is a language-learning website where each language is its own illustrated world: French, Spanish, Korean, Chinese, Japanese and English.

![The Japanese world, Kana Garden](docs/images/world.jpg)

![A lesson in the French world](docs/images/lesson.jpg)

## Features

- **Six language worlds**, each with its own landscape, colours and learning path.
- **156 lessons**: 2 course lessons and 24 practice lessons per language.
- **12 learning modes**: picture match, word to picture, context check, fill the gap, type it, sentence forge, sound hunt, say it, story cards, meaning builder, live scenes, and listen and answer.
- **Wrong answers come back** with their options reshuffled. A lesson ends only when every question is right.
- **Native scripts with romanization**, and audio at normal or slow speed.
- **Accounts**: sign up, log in, password reset, log out and delete account.
- **Profile**: picture from the camera or gallery, daily progress calendar, statistics and 12 levelled badges.
- **XP, streaks and daily goals**, counted in the learner's own time zone.
- **Leaderboard**, weekly and all-time, with medals for the top three.
- **Works on phones, tablets and computers**, with keyboard and reduced-motion support.

## Built with

| Part | Technology |
| --- | --- |
| Website | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 and custom CSS |
| Motion and 3D | Framer Motion, Three.js with React Three Fiber |
| Accounts and database | [Supabase](https://supabase.com) (Auth and PostgreSQL with Row Level Security) |
| Speech | The browser's built-in Web Speech API |

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer and a free Supabase project.

1. **Get the code**

   ```bash
   git clone https://github.com/yashashvijain/lingoverse.git
   cd lingoverse
   npm install
   ```

2. **Set up the database.** In your Supabase project, open the SQL Editor and run each file in [`supabase/migrations`](supabase/migrations) in order of its name, then [`supabase/seed.sql`](supabase/seed.sql).

3. **Set up log-in links.** In Supabase, open Authentication → URL Configuration. Set the Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` to the Redirect URLs.

4. **Add your keys.** Copy `.env.example` to `.env.local` and fill it in:

   | Variable | What it is |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Its public (anon or publishable) key |
   | `NEXT_PUBLIC_SITE_URL` | The site's address, `http://localhost:3000` for now |

   `.env.local` is ignored by git. Keep it that way.

5. **Start the site**

   ```bash
   npm run dev
   ```

   Then open <http://localhost:3000>.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds the production version |
| `npm run start` | Runs the production version after a build |
| `npm run lint` | Checks the code style |
| `npm run check:content` | Checks every lesson: answers, pictures and exercise types |
| `npm run db:catalog` | Rewrites `supabase/seed.sql` after lessons change |

## Project structure

```text
src/
  app/            Pages: home, languages, learn, modes, lesson, profile, leaderboard, log-in
  components/     Interface pieces: exercises, lesson player, illustrations, profile, navigation
  content/        Languages, courses, word banks and the 12 modes
  lib/            Accounts, progress, badges, grading, speech and Supabase clients
  proxy.ts        Refreshes sessions and protects private pages
supabase/
  migrations/     Database tables, security rules and functions
  seed.sql        The list of lessons that can earn XP
scripts/          Helper scripts
```

## Adding lessons

1. Add course lessons in `src/content/courses`, or mode content in `src/content/banks`.
2. Run `npm run check:content`.
3. Run `npm run db:catalog`, then run the new `supabase/seed.sql` in the Supabase SQL Editor. The database gives XP only for lessons on that list.

## Security

- Row Level Security lets learners read and change only their own data.
- XP is worked out inside the database, never taken from the browser.
- Profile pictures are shrunk in the browser, which also removes hidden data such as location. Only their owner can see them.

## Put it online

The site is ready for [Vercel](https://vercel.com): import this repository, add the three variables above using your real web address for `NEXT_PUBLIC_SITE_URL`, and deploy. Then add that address, and the same address followed by `/auth/callback`, to Supabase's URL Configuration.

## Good to know

- Most lesson content is a draft awaiting review by native speakers.
- Voices come from the learner's device, so sound quality varies. Speech checking in "Say it" needs a browser with speech recognition, such as Chrome, Edge or Safari.
