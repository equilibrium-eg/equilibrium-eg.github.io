# Project handoff — الاتزان الكيميائي (Chemical Equilibrium platform)

Read this first. It records every decision made so far, so a new session can continue exactly where the last one stopped.

## What this is
An adaptive learning website for **Egyptian 3rd-year secondary chemistry — Chemical Equilibrium / Le Chatelier's principle**. Project owner: **Miss Arwa Yousef** (teacher; presenting it to her university supervisor). Talk to the people working on it in **Egyptian Arabic**, short and practical.

- Live site: **https://equilibrium-eg.github.io** (GitHub Pages, branch `main`, root). Push to `main` = deploy in ~1–2 min.
- Repo: `equilibrium-eg/equilibrium-eg.github.io` (public, neutral GitHub organization).
- **Keep the project anonymous:** no personal names other than Arwa Yousef anywhere in the site, commits or links.

## Files
| Path | What |
|---|---|
| `index.html` | **Built** single-file site that is served. Never edit by hand. |
| `src/content.js` | Concepts, diagnostic test (`PRETEST`), 6 units (sections, sims, misconceptions, quizzes), enrichment `CHALLENGES`. Equation mini-syntax is documented at the top. |
| `src/hints.js` | Acquire knowledge: `HINTS` (2 hints + per-wrong-option explanation per question), `EXPLAIN` (concept explainers), `KEYS` (keyword → concept). |
| `src/sims.js` | 7 conceptual simulations (dyn, fescn, kc, no2, piston, kp, cat). |
| `src/app.js` | App logic. `CONFIG` at the top (Apps Script URL, review tags, thresholds). |
| `src/art.js`, `src/style.css`, `src/index.template.html` | SVG art, styles, page shell. |
| `build.py` | `python3 build.py` → rebuilds `index.html` from `src/`. **Always rebuild before committing.** |
| `Code.gs` | Google Apps Script backend (logging). Lives in the Google Sheet's Apps Script; this copy is for reference. |
| `docs/presentation/` | PowerPoint deck (`.pptx`) + its generator (`build.js`, `rtlfix.py`, screenshots). |

## Decisions already made (do not reopen without the owner)
- **3 paths** by pre-test %: **علاجي 0–49** (blue, all 6 units in order) · **تصحيحي وداعم 50–79** (green, only weak concepts + misconceptions + reassessment) · **إثرائي 80–100** (purple, critical-thinking challenges + open lab). Student may choose any path; recommended one is highlighted.
- **Login:** email + phone only, with a consent checkbox. Progress also kept in the browser (localStorage).
- **Diagnostic & post-test:** 14 MCQs mapped to 11 concepts; free navigation (number bar, mark-for-review, submit anytime); unanswered = wrong but logged as `skipped`. Questions are drafts **pending teacher approval** (tag shown while `CONFIG.showReviewTags = true`).
- **Assistant name: Acquire.** It is **free and content-based** (no paid AI API — owner does not want to pay). 3-level hints, "why is my answer wrong", concept explainers, activity suggestions from weak concepts, Arabic/English keyword matching, out-of-scope → "ask your teacher". **Disabled during pre/post tests.** `Code.gs` still contains an optional Claude-API chat proxy; it is unused.
- **Branding:** title "الاتزان الكيميائي / Chemical Equilibrium" (old name "الكيمياء في قفص الاتهام" was dropped). Visual design follows the pastel reference (navy nav, blue/green/purple path cards, robot mascot).
- **Hosting:** GitHub Pages. **Netlify was abandoned — `*.netlify.app` is blocked in Egypt (since mid-2026).** Don't move to Netlify.
- **Scientific rules:** follow the teacher's revised scientific spec. HI numerical examples (Kc≈50 vs 55.16, no temperature), K units/rounding, Q, and unapproved extra reactions stay **hidden from students** until the teacher confirms. Simulations are labelled conceptual/illustrative; never invent data.

## Data → Google Sheet
- `CONFIG.API_URL` in `src/app.js` = the Apps Script Web App (`.../exec`) of the Sheet owned by the neutral Google account.
- Every event is POSTed (text/plain JSON `{action:'log', ...}`); failed sends queue in localStorage and retry.
- Sheet tabs created automatically: **Log** (one row per event) and **Students** (one row per student: pre %, path, weak concepts, post %, fixed concepts, units done, Acquire questions).
- Events: login, mood, pretest_complete, path_selected, unit_open, sim, quiz_answer, hint, concept_fixed, unit_complete, chat_open, chat_question, acquire_explain, acquire_unmatched, posttest_complete, logout.
- If `Code.gs` changes: Apps Script → Deploy → Manage deployments → edit → **New version** (URL stays the same).

## How to make a change
1. Edit files in `src/` (content changes usually only touch `content.js` / `hints.js`).
2. `python3 build.py`
3. Test locally (e.g. headless Chrome/Playwright on `index.html`; set `CONFIG.API_URL=''` in the page to avoid writing test rows to the real Sheet).
4. Commit and push to `main`.

## Open items / next steps
- DONE 2026-11-25: teacher approved the 14 diagnostic questions, all review-tagged sections, the 0 °C NO₂ description and the six video scripts → `CONFIG.showReviewTags = false`.
- Unit objectives were removed from the page at the owner's request (data stays in `UNIT_EXTRA.obj`, unused).
- HI example in Unit 3 (approved by owner 2026-11-25): Kc = 50, illustrative concentrations chosen to give 50, **round final answers to one decimal place**, **Kc written without units**; quiz Q3c. Q and extra reactions stay hidden.
- Unit story videos (AR/EN) live in `video/`; production files and scripts are outside the repo.
- 2026-11-28 (new teacher PDF «تقرير متابعة مراحل إعداد الموديول»): drafted 3 student-content additions on `staging`, marked `draft:true` (shows a "pending approval" tag; `app.js` renders `s.draft → reviewTag(true)`): u1 «الانعكاسي وغير الانعكاسي» (Mg + 2HCl example), u2 first section «نظرية التصادم (معرفة سابقة)», u4 «المستويات الثلاثة للتمثيل الكيميائي» (NO₂/N₂O₄). NOT pushed — waiting for Arwa's approval; on approval remove the `draft:true` flags, rebuild, then push. Added the same night (also `draft:true`): u3 «قيمة K لا يشترط أن تساوي الواحد», u3 «نشاط: حلل الجدول» (illustrative H₂/I₂/HI concentration table, Kc ≈ 50.3, answer in <details>), u6 «مواقف للتطبيق» (ammonia plant + sealed NO₂ tube, approved reactions only).
- 2026-11-28 review round 1 (from the presentation session, via Arwa) applied on `review-additions`: "in an open container" for Mg + 2HCl; collision theory now says "surface area of solids" + a pressure (gases) bullet, with two SVG figures (effective vs ineffective collision; energy profile with activated complex and Ea); the "K need not equal 1" text is merged as bullets into «دلالة قيمة Kc» (that section now also carries `draft:true` until approved) with "for the same chemical equation, its value changes only with temperature"; table activity has an SVG concentration–time chart ("illustrative data") and a "think first, then open the answer" line; «المستويات الثلاثة» no longer uses the research term "deep understanding" and has a three-panel SVG; u6 situations have a "think first" line. Figures live in `FIG` (src/art.js) and are inserted with `{{art:name}}` inside section HTML (rendered in app.js). Acquire: `XTOPICS` + `XKEYS` in hints.js (irreversible, effective collision, activation energy, activated complex, three levels); 'طاقه التنشيط' moved from c_cat keys to x_ea.
- Note: u6 «مواقف للتطبيق» may not appear in the corrective path, so it does not fully close the transfer-of-learning gap; moving applied situations to a place every path sees (before the post-test) is deferred to the improvement cycle.
- 2026-11-28 review round 2 (Arwa wants everything tonight; all `draft:true` on `review-additions`): quiz items Q1d (c_dyn), Q2c (c_mass), Q3d (c_kc), Q4c (c_temp) with HINTS; an "Explain" open question per unit (`explainQ` in each unit; card «فسّر بكلامك» after the quiz → model answer + 2/1/0 rubric + self-rating; logged as `explain_answer` (unit|text, up to 1500 chars) and `explain_self` — Code.gs logs any event to Log, no redeploy needed; the teacher scores 2/1/0 from the Sheet); game «كمّل خريطة المفاهيم» (`cmap`, 7 links + 2 distractors, dropdowns); before the post-test every path sees «مواقف للتطبيق» (route `posttest` shows `vApply()` until `S.applied`); DOK metadata `dok` on PRETEST (P01:1 P02:2 P03:2 P04:2 P05:2 P06:2 P07:2 P08:2 P09:1 P10:2 P11:3 P12:2 P13:1 P14:2), not shown to students.
- DOK level 4: «صمّم تجربتك» (extended task).
- DOK level 3 in the platform: the "Explain" open questions, the table-analysis activity, the applied situations, and the enrichment CHALLENGES.
- Q2c (collision theory) and Q3d (meaning of Kc) carry `nofix:true`: answering them correctly does NOT mark c_mass / c_kc as fixed (they do not really measure those concepts). Q1d and Q4c do count.
- vApply shows its own Acquire bubble («قبل الاختبار البعدي: فكّر في الموقفين…»); the u6 situations put each equation in its own `eqblock`.
- 2026-11-29 (draft, `review-additions`): «مؤشر الفهم العميق» card in vReport — semicircle gauge `FIG.gauge` (0–2; zones 0–0.7 بداية red, 0.7–1.4 في الطريق yellow, 1.4–2 فهم عميق green; zone is chosen from the value rounded to one decimal). Index = mean of the available components (each 0–2): application = correct post-test answers on dok=2 items ÷ their count × 2; misconceptions = pre-weak concepts NOT in post-weak ÷ pre-weak × 2, i.e. pre vs post (no pre-weak → post correct-concept share × 2; no post-test yet → not measured); `S.fixed` is not used by the index; linking = best concept-map score (`S.games.cmapBest`) ÷ 7 × 2; explanation = mean `explain_self` (shown "(self-rated)"). Missing component → "Not measured yet" + a button to the activity; fewer than 2 components → grey gauge. Bars under 1 get a button (weak unit / misconception cards / concept-map game / next "Explain"). Event `deep_index` = "total|app=…|mis=…|link=…|expl=…", logged once per post-test (`S.deepLogged = S.post.at`).
- Mapping PDF lessons ↔ units: Lesson 1 ← u1 (reversible, dynamic, closed system) + u2 + u3; Lesson 2 ← u1 (Le Chatelier, concentration) + u4 + u5 + u6; Lesson 3 ← simulations + CHALLENGES + open lab. Note: transfer of learning (design basis 4.7) is only met in the enrichment path (CHALLENGES/open lab hidden for remedial/corrective).
- Decisions settled with Arwa (2026-11-28) about the teacher PDF:
  - Official name: «الاتزان الكيميائي». «الكيمياء في قفص الاتهام» is an old name from the report draft.
  - Google Sites was a first stage described in the report; the standalone platform is the current version.
  - The report draft's test (15 items: 10 MCQ + 5 essay) evolved into the current 14 MCQs after the teacher's review; the essay part became «فسّر بكلامك».
- Next improvement cycle (not now): a real lab-experiment video. (Drag-and-drop and affective objectives were pulled forward into «تحسينات دورة 0».)
- The presentation is owned by another session (v5, not in the repo): do NOT rebuild from docs/presentation/build.js.
- Owner mentioned a possible **7th lesson** — content not received yet.
- 2026-11-29: the teacher APPROVED all review-additions content (6 sections, figures, quiz items Q1d/Q2c/Q3d/Q4c, «فسّر بكلامك», concept-map game, the apply step before the post-test, the deep-understanding index). All `draft:true` flags removed and merged into `main`. The `draft` mechanism stays in app.js for future drafts.
- 2026-11-29: Acquire voice lines 138–143 added (apply step, concept-map intro/full/errors, after «فسّر بكلامك» send, deep index card); audio normalised to the old lines' level. Committed on staging, not on main yet (waiting for «ارفع»).
- 2026-11-29 **«تحسينات دورة 0» (Cycle-0 improvements, after the report review)** — NOT the "improvement cycle" (that one comes after the pilot). On `review-additions`, all `draft:true` until the teacher approves:
  1. Concept map = real drag-and-drop (Pointer Events: mouse + touch; tap card then tap spot also works; keyboard: Enter on card then on spot). Placed cards can be dragged again or back to the bank. Bank is sticky; auto-scroll while dragging. Dropdown kept behind the «اختيار من قائمة» toggle (`S.cmList`, event `game_mode`). Same check/explanations/`cmapBest`; `game_answer` now `cmap:n/7|drag|list`.
  2. Attitude scale (affective objectives) `ATTITUDE` in content.js: 8 statements (objectives و1–و4, 2 each, not shown), 1–5 scale. Shown once after login before the pre-test (route `pretest` shows `vAttitude('pre')` until `S.att.pre`) and once after the post-test before the report (`report` shows `vAttitude('post')` until `S.att.post`). Skip allowed. Events `attitude_pre` / `attitude_post` = "v1|…|v8" or "skipped". No result shown, not in the deep index.
  3. Extended task DOK 4 «صمّم تجربتك» `EXTTASK` (NO₂/N₂O₄ claimed endothermic): 4 parts (hypothesis, variables, steps, interpretation), model answer per part after sending, self-rating 2/1/0 per part (total /8, teacher rubric). In the enrichment open lab and in the report as «تحدٍّ ممتد (اختياري)» for everyone. State `S.ext`; events `extended_task` (A=…|B=…|C=…|D=…, up to 3000 chars) and `extended_self` (a|b|c|d|total=n/8).
- 2026-11-29: the teacher APPROVED «تحسينات دورة 0» (drag-and-drop concept map, attitude scale pre/post, «صمّم تجربتك») and the Acquire lines 138–143 (bubble text = recorded text exactly). `draft` flags removed; merged into `main`.
- 2026-11-29 (teacher APPROVED, merged into `main`): Acquire lines 144–146 — 144 when the «رأيك يهمنا» screen shows (pre and post); 145 when «صمّم تجربتك» first scrolls into view (lab or report; held until ≥5 s after the page opens so the route greeting does not cut it); 146 in the concept map, drag mode only, ~6 s after 139, once per student (`S.v146`). Bubble text = recorded text exactly, no emoji.
- `media/` (not linked from the site): `stories.mp4` (unit stories compilation) and `walkthrough.mp4` (technical walkthrough; 2026-11-30 extended to 3:57 with 6 new scenes t11–t16: new unit sections + unit goals, «فسّر بكلامك» + apply step, drag-and-drop concept map, «رأيك يهمنا» + «صمّم تجربتك», deep-understanding index, teacher report page; editor in the video project outside the repo). `intro.mp4` held back: it shows team first names (أسماء، أحمد، مريم، نُسيبة) on screen, which conflicts with the anonymity rule — waiting for the owner's decision.
- 2026-11-29 (merged into `main` on the owner's «ارفع»; the teacher APPROVED the goals card/page the same night, `draft` removed; Sheet's Code.gs updated by the owner):
  - Pre/post logs now also carry the chosen option: `... | ans=P01:A,P02:C,...,P14:-` (old rows have only 1/0/skipped).
  - Teacher report page `#teacher` (works without student login): password → POST `{action:'stats',pass}` to Code.gs → aggregated counts only (no emails/phones/free text): students per test, means, paired gain, recommended paths, % correct per concept pre/post, option A–D frequencies per question pre/post with the most-chosen wrong option, attitude means pre/post, counts of «فسّر بكلامك»/«صمّم تجربتك». CSV + print. Latest row per email wins. Password = Script Property `TEACHER_PASS`; 20 wrong tries lock for 10 min. **Needs Code.gs pasted + New version.**
  - Goals: collapsible «🎯 أهداف المحور» card at the top of each unit (`UNIT_EXTRA.obj`) and a page `#goals` with the report's 8 knowledge / 5 skill / 4 attitude goals in student wording (`GOALS` in content.js), linked from the welcome page and the menu. Approved.
  - Review fixes: path-name pills white again (game pills scoped to `.gtop`); old Kp "pending approval" note removed; Kp givens kept with their units in RTL; dashboard button «اسأل Acquire»; games back arrow per language and no duplicate header; Acquire bubble lets taps pass through; ≥40px tap targets on mobile; favicon; extra bottom padding.
- Pilot with students → analyse pre/post + usage from the Sheet (DBR evaluation cycle).
