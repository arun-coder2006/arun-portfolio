# Arun R — Interactive Developer Portfolio

The original 3D slingshot experience, target-hit navigation, visual scene, and page content are retained. The project is separated into HTML, CSS, and JavaScript and now includes a Supabase-backed contact form and private admin dashboard.

## Run locally
1. Extract this folder.
2. Serve it with a local static server (recommended): `python -m http.server 8000` from this folder.
3. Open `http://localhost:8000`. The Three.js, Supabase JS, and Google Fonts CDN dependencies require an internet connection.

## Supabase setup (one time)
1. Open your Supabase project `vozqbnvaaycjhbeofvig`.
2. In **SQL Editor**, run `supabase/schema.sql`. This creates the profile, projects, skills, messages, and admin-membership tables with Row Level Security policies.
3. In **Authentication → Users**, create your admin user with your own email and a strong password.
4. Copy that user's UUID, then run this SQL (replace the UUID):
   ```sql
   insert into public.portfolio_admins (user_id) values ('YOUR-AUTH-USER-UUID');
   ```
5. Open `admin.html` on your hosted site and sign in with that account. Only UUIDs explicitly inserted into `portfolio_admins` pass the admin check.
6. The public contact form writes to `portfolio_messages`; public visitors cannot read messages. The admin dashboard can edit profile details and manage projects, skills, and messages.

## Security notes
- `assets/js/supabase-config.js` contains the project URL and publishable key. A publishable key is intended for browser use; database security is enforced by RLS.
- Never put a Supabase `service_role` / secret key in this project, HTML, JavaScript, or GitHub.
- Keep the admin account password private. Do not disable RLS.
- Contact submissions are public inserts only; reading, updating, and deleting messages requires an authorised admin account.

## Project structure
- `index.html` — public portfolio
- `assets/css/style.css` — original portfolio styles + contact form styles
- `assets/js/script.js` — original Three.js scene and game behaviour
- `assets/js/portfolio-db.js` — public Supabase content and contact form integration
- `assets/js/supabase-config.js` — Supabase URL and publishable key
- `admin.html` — private admin sign-in and dashboard
- `assets/js/admin.js`, `assets/css/admin.css` — dashboard logic and styling
- `supabase/schema.sql` — database schema and RLS policies
- `assets/images/arun-profile.webp` — supplied profile photo

GitHub: https://github.com/arun-coder2006
