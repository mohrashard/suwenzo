# Growth agents

A small team of Claude agents that works on Suwenzo's search traffic once a week. It prepares changes and never publishes them.

| Role | File |
|---|---|
| Manager | `.claude/skills/weekly-growth/SKILL.md` |
| Search analyst | `.claude/agents/suwenzo-analyst.md` |
| Researcher | `.claude/agents/suwenzo-researcher.md` |
| Writer | `.claude/agents/suwenzo-writer.md` |
| QA checker | `.claude/agents/suwenzo-qa.md` |

Run it by hand with `/weekly-growth` in Claude Code. Reports go to `growth/reports/`. This repo is public, so reports, plans and search data are kept out of git.

## Approving work

1. Read the report, then run `npm run dev` and look at the pages.
2. Happy: commit and push to `main`. Not happy: tell Claude what to change, or discard the changes.

Until you do one or the other, the next run only reports. It will not write over waiting work.

## Connecting Google (once)

1. In [Search Console](https://search.google.com/search-console), add and verify `suwenzo.com`, then submit `https://www.suwenzo.com/sitemap.xml`.
2. In [Google Analytics](https://analytics.google.com), create a property for the site. Note the measurement ID (`G-...`) and the numeric property ID.
3. In your hosting settings, set `NEXT_PUBLIC_GA_ID` to the measurement ID and redeploy. Tracking and its privacy notice stay off until then.
4. In [Google Cloud](https://console.cloud.google.com), pick a project, enable the "Google Search Console API" and "Google Analytics Data API", and create a web OAuth client with the redirect address `http://localhost:3000/api/auth/callback`. An existing client with that address works too. If the consent screen is in "Testing", Google ends the sign-in after 7 days, so publish it.
5. Create `.env.local` in this folder (git ignores it):

   ```
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=
   GA4_PROPERTY_ID=
   ```

6. Stop the dev server, run `npm run growth:login`, and tick both permission boxes. Access is read-only, and the token is saved in `.suwenzo` in your user folder.
7. Run `npm run growth:data` to test it.

## Commands

| Command | What it does |
|---|---|
| `npm run growth:login` | Connects Google |
| `npm run growth:data` | Fetches search and visitor numbers |
| `npm run growth:check` | Builds the site and runs every check |
