# SLAKSA Multi-Course Live Platform (`slaksa.web.app`)

This workspace powers the Saudi Logistics Academy (SLA) live classroom and study web platform across 8 active courses (`AIS215`, `ENG101`, `ENG201`, `FTO211`, `OHS113`, `RLO214`, `SCM215`, `SSK103`) plus 1 placeholder (`HSE215`, 2 lessons/week, awaiting course spec).

## Project & Deployment Guardrails (Do Not Cross-Deploy)
- **Live URL:** `https://slaksa.web.app` (`/` = searchable Course Hub Landing Page; clean course paths `/ais215`, `/eng101`, `/eng201`, `/fto211`, `/hse215`, `/ohs113`, `/rlo214`, `/scm215`, `/ssk103`, plus open self-study hub `/extra-study` and Individual Learning Plan portal `/ilp`)
- **ILP Portal (`/ilp` -> `public/ilp.html`):** Standalone Individual Learning Plan portal (SLA-TA-PR-01, Forms `SLA-TA-F-016` & `SLA-TA-F-017`) backed by a Google Apps Script Web App (`GAS_WEB_APP_URL`). Provides a bilingual quick prep guide, Trainee Form with 6-character PIN lookup, Trainer Dashboard with SLA-TA-PR-01 status criteria reference, and printable 2-column A4 PIN cut-out slips. Keep `sla_ilp_web_app_complete_code_gs.js`, `TRAINER_PIN`, and all student ILP records/PINs strictly local in `SLA ILP Forms/` — NEVER copy them into `SLA_WebApp/`.
- **Extra Study Hub (`/extra-study`):** Open to ALL signed-in students & teachers across 3 English-for-different-purposes tracks (`STEP Grammar` 30 units with Arabic self-study help, `LogiBridge` 16 logistics English units + offline branching roleplays, and `IELTS Lab`). Progress & missed points save to `/extraStudy/{uid}` (`paperWork` strictly teacher-only) so teachers can inspect active students and print pure-white A4 (`>= 12pt`) **Student Written Worksheets** and **1-on-1 Private Lesson Guides & Answer Keys**.
- **Adding Future Courses:** Add one entry to `SLA_COURSES` in `public/data/courses.js` (automatically adds the course card, search/track filters, topbar switcher option, and `/<code>` URL route).
- **Firebase Project ID:** `ais215jan27` (Hosting Site ID: `slaksa`, legacy redirect site: `ais215jan27`)
- **GitHub Repository:** `https://github.com/6sevaan8-cloud/SLA_WebApp` (Public)
- **Deploy Command (Windows PowerShell):**
  `npx.cmd -y firebase-tools@latest deploy --only hosting --project ais215jan27 --non-interactive`
- **Never deploy this workspace** to `languamagic` or `sevaan-personal`.

## Classroom & Pedagogical Architecture
- **3-Screen Classroom Setup:**
  1. **Smartboard:** Displays the official SLA PowerPoint `.pptx` slides (kept in each course's local `*_Course_Package/04_Classroom_Slides_PPTX/` folder on Google Drive).
  2. **Teacher Smartphone (`6sevaan8@gmail.com` via Google Sign-In):** Runs the `📱 Phone Remote` (`js/views-teacher-mobile.js`) to open 4-letter Room Codes, lock/unlock steps (`strictLock: true`), deal dynamic online-only team cards, monitor live student progress, and host the 10-round live class game.
  3. **Student Smartphones:** Calm, uncluttered **CEFR A2–B1** plain-English 5-step lessons (`1. Warm-Up`, `2. 100-Truck Test`, `3. Team Card`, `4. Exit Check`, `5. 10-Round Game`) with `A-` / `A+` font controls and offline Arabic (`🌐 عربي`) glossary/summaries.
- **Confidentiality Firewall:** Never commit or deploy confidential exam papers (`03_Exams_and_Resits_CONFIDENTIAL`), plaintext `TEACHER_ONLY_PIN_Master_Sheet.md` files, `sla_ilp_web_app_complete_code_gs.js`, `TRAINER_PIN`, or student ILP records/PINs into this repository.
- **Firestore Security Rules:** Always delegate any edits to `firestore.rules` to the `firestore-rules-author` subagent.
