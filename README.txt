DUMBBELL DAILY - complete workout app (free PWA, iPhone + Android)

FILES: index.html (the app), config.js (your Supabase keys), supabase_setup.sql, sw.js, manifest.json, icons, PDF.

A) RUN IT WITHOUT ACCOUNTS (works immediately)
   Leave config.js as it is. Everything saves on the phone only.

B) TURN ON ACCOUNTS + CLOUD SYNC WITH SUPABASE (free plan)
   1. supabase.com > New project.
   2. SQL Editor > New query > paste supabase_setup.sql > Run. (Creates the "profiles" table with row-level security.)
   3. Project Settings > API: copy "Project URL" and the "anon / publishable" key into config.js.
      Never use the service_role key in this app.
   4. Authentication > URL Configuration: set Site URL to your hosted address
      (for GitHub Pages: https://YOUR-NAME.github.io/fitbody/).
   5. Authentication > Providers > Email: for quick testing you can turn off "Confirm email";
      leave it on for real users (they confirm by email, then sign in).
   6. Commit and push config.js to your repo.

C) HOST IT (free): GitHub Pages / Netlify / Cloudflare Pages. Put all files at the root of the site.

D) INSTALL ON PHONE: open the address.  iPhone: Safari > Share > Add to Home Screen.  Android: Chrome menu > Install app.

HOW IT WORKS: first launch -> create account (name, email, password) -> body info (age, sex, height, weight, goal weight)
-> training info (goal, level, days/week, time, problem areas) -> plan is generated -> edit any day in the Plan tab.
Progress, weigh-ins, personal bests and plan edits sync to Supabase (one row per user, protected by row-level security).
