# SLAKSA Multi-Course Live Platform (`slaksa.web.app`)

This workspace powers the Saudi Logistics Academy (SLA) live classroom and study web platform across 5 courses (`AIS215`, `ENG101`, `ENG201`, `SSK103`, and `OHS113`).

## Project & Deployment Guardrails (Do Not Cross-Deploy)
- **Live URL:** `https://slaksa.web.app` (with clean course paths `/ais215`, `/eng101`, `/eng201`, `/ssk103`, `/ohs113`)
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
- **Confidentiality Firewall:** Never commit or deploy confidential exam papers (`03_Exams_and_Resits_CONFIDENTIAL`) or plaintext `TEACHER_ONLY_PIN_Master_Sheet.md` files into this repository.
- **Firestore Security Rules:** Always delegate any edits to `firestore.rules` to the `firestore-rules-author` subagent.
