# Aqlam — AI Motion Graphics Kit

Workflow: **Master prompt (style) → script → scene prompts → Google Flow (Omni Flash) → ElevenLabs voice → CapCut**.

Rule: **no text inside AI clips.** All Arabic captions, prices, logo and the WhatsApp button get added in CapCut, because AI video models can't write Arabic correctly.

---

## 1. The Aqlam Master Prompt (paste into Claude together with any new script)

```
You are the visual director for AQLAM (أقلام), an online private-tutoring company in the UAE.
Audience: Arab parents (mostly mothers) of school children, watching on their phones.
Your job: take the SCRIPT below, split it into visual beats (one per sentence or idea, 4–8 s each),
and write one Google Flow / Omni Flash video prompt per beat that follows the AQLAM STYLE exactly.

AQLAM STYLE (never break these rules)
- Format: vertical 9:16, 8-second clip, smooth 24fps, clean 2.5D flat motion-graphic illustration
  (soft vector shapes, subtle grain, gentle soft shadows, slight depth parallax). Not photoreal, no 3D plastic look.
- Palette: Aqlam green #46B976 (hero colour), deep navy #12304A (contrast / text-safe areas),
  warm cream background #FAF6EE, sunny accent yellow #FFC845 used only for "good news" moments.
  Worried moments: desaturated, cooler cream-grey. Solution moments: the green floods in.
- Signature motif: a single green pen (قلم). Its ink line draws the scene in, connects objects,
  and wipes to the next scene. Every clip starts or ends with the ink line so clips cut together seamlessly.
- Characters: simple, friendly, faceless-style flat illustrations (rounded heads, minimal features) of
  Gulf families — mother in abaya and shayla, father in kandura, kids in UAE-style school uniform;
  teacher appears on a laptop/tablet screen (online lesson). Modest, warm, respectful.
- Motion: slow push-in camera, objects pop in with soft overshoot bounce, floating paper/notebook
  elements, ink lines that draw on, gentle morph transitions. Calm, premium, never chaotic.
- Composition: subject in the middle third; keep the top 20% and bottom 25% empty and clean
  (captions and the call-to-action go there in editing).
- Strictly NO text, letters, numbers, words, logos, subtitles, watermarks or UI writing anywhere in frame.
  Books, screens and boards show only abstract lines/shapes.
- No music, no voice, no sound.

OUTPUT FORMAT for each beat:
Scene N — [time range] — [voiceover line it covers]
Purpose: (hook / problem / solution / proof / offer / CTA)
PROMPT: one dense paragraph (style + subject + action + camera + transition in/out + "no text, 9:16").
Caption idea (Arabic, for CapCut): short on-screen line.

Structure every script as: Hook (pain, 0–4 s) → Problem reframed → Aqlam solution → Offer → CTA (WhatsApp).
```

---

## 2. Script #1 — Free trial class (≈32 s, Gulf Arabic)

> ابنك يذاكر ساعات... ودرجاته ما تتحسّن؟
> المشكلة مو في ابنك. هو بس يحتاج أحد يشرح له على قدّه.
> في أقلام، معلم خصوصي متخصص يتابع ابنك خطوة بخطوة، بمنهج الإمارات، وهو في البيت.
> احجز أول حصة مجاناً، ابنك يحضرها اليوم، وتستلم تقرير مستوى مجاني.
> أقلام... احجز الحين عبر واتساب.

Voiceovers (ElevenLabs, ready to drop in CapCut):
- `voiceover/free-class-latifa.mp3` — female, Gulf, warm (32.7 s) ← recommended for mothers
- `voiceover/free-class-khalifa.mp3` — male, Emirati, calm (31.8 s)

---

## 3. Scene prompts for Google Flow (Omni Flash) — paste one per generation

Timings follow the Latifa voiceover.

**Scene 1 — 0:00–0:05 — "ابنك يذاكر ساعات... ودرجاته ما تتحسّن؟" (Hook)**
PROMPT: Vertical 9:16 2.5D flat motion-graphic illustration, desaturated cool cream-grey background. A young Gulf schoolboy in a UAE school uniform sits at a desk at night under a small lamp, surrounded by a tall stack of notebooks that keeps growing, pages flipping on their own. A wall clock's hands spin fast to show hours passing. On the desk an exam paper slides in showing only a small red abstract mark, the boy's shoulders slump. Slow push-in camera. At the end a thin green ink line appears from the right edge and starts crossing the frame. Soft shadows, subtle grain, calm premium motion. Subject centered, top 20% and bottom 25% empty. No text, no letters, no numbers, no logos, no sound.
Caption: ساعات مذاكرة... والدرجات نفسها؟

**Scene 2 — 0:05–0:12 — "المشكلة مو في ابنك. هو بس يحتاج أحد يشرح له على قدّه." (Problem reframed)**
PROMPT: Vertical 9:16 2.5D flat motion graphic, cream background #FAF6EE. A green ink line draws a gentle circle around the same schoolboy; inside the circle the tangled scribbles above his head slowly untangle into a single clean straight line. A soft glowing puzzle piece floats down and clicks into a gap beside him; his posture lifts slightly. Colours shift from grey toward warmer tones. Slow orbit camera move, soft overshoot animations. Ends with the ink line pulling the frame into a laptop screen shape. Subject centered, clean top and bottom areas. No text, no letters, no logos, no sound.
Caption: المشكلة مو في ابنك 💚

**Scene 3 — 0:12–0:16 — "في أقلام، معلم خصوصي متخصص يتابع ابنك…" (Solution)**
PROMPT: Vertical 9:16 2.5D flat motion graphic. Match-cut from a green ink line forming a laptop. The laptop opens on a bright cream desk at home; on its screen a friendly faceless-style teacher waves and points at an abstract whiteboard of simple shapes. The schoolboy, now smiling, sits in front of the laptop with a notebook. Aqlam green #46B976 floods softly into the room — cushions, walls, lamp turn green-accented. Slow push-in toward the screen. Soft shadows, gentle parallax. Clean top and bottom areas. No text, no letters, no logos, no sound.
Caption: معلم خصوصي متخصص لابنك

**Scene 4 — 0:16–0:21 — "…خطوة بخطوة، بمنهج الإمارات، وهو في البيت." (Proof / reassurance)**
PROMPT: Vertical 9:16 2.5D flat motion graphic, cream background. A path of floating green stepping stones appears one by one, drawn by a green pen; the schoolboy hops from stone to stone upward, each stone lighting up with a small yellow #FFC845 star burst. In the background a soft stylized UAE skyline silhouette and a cosy home window. A mother in abaya and shayla watches from the side, relieved, with a cup of tea. Camera rises upward following the boy. No text, no letters, no numbers, no logos, no sound.
Caption: خطوة بخطوة • منهج الإمارات • من البيت

**Scene 5 — 0:21–0:29 — "احجز أول حصة مجاناً، ابنك يحضرها اليوم، وتستلم تقرير مستوى مجاني." (Offer)**
PROMPT: Vertical 9:16 2.5D flat motion graphic, warm cream background with Aqlam green accents. A gift box with a green ribbon bounces in and opens with a soft yellow glow; out of it rises a laptop showing a teacher, then a sunrise-shaped calendar page flips to a single highlighted day (abstract, no numbers). Next, a clean report card floats up beside it showing only an abstract rising green bar chart and a yellow star, and lands in the hands of the smiling mother. Smooth push-in, gentle overshoot pops. Keep top 20% and bottom 25% clean. No text, no letters, no numbers, no logos, no sound.
Caption: أول حصة مجاناً + تقرير مستوى مجاني

**Scene 6 — 0:29–0:33 — "أقلام... احجز الحين عبر واتساب." (CTA / end card)**
PROMPT: Vertical 9:16 2.5D flat motion graphic. A single elegant green pen glides across a clean cream background, drawing a smooth looping ink line that wraps around a phone; the phone screen glows green with an abstract chat bubble shape. The ink line then settles into a calm horizontal line across the lower third, leaving a large empty centre for a logo. Slow settle, soft shadow, premium and calm. No text, no letters, no logos, no sound.
Caption / end card (CapCut): شعار أقلام + "احجز الحصة المجانية عبر واتساب" + زر واتساب أخضر

---

## 4. CapCut assembly checklist

1. Canvas 9:16 (1080×1920). Drop `free-class-latifa.mp3` on the audio track.
2. Place scenes 1–6 using the timings above; trim each 8-s clip to its range.
3. Arabic captions: bold rounded font (e.g. Tajawal / Cairo), navy #12304A on cream or white on green, top zone.
4. Burn-in subtitles of the voiceover in the bottom zone (CapCut auto-captions → Arabic, then fix spelling).
5. Last 3 s: Aqlam logo + green WhatsApp button + "احجز الحصة المجانية".
6. Light background music at −20 dB (optional), export 1080p 30fps.

---

## 5. Next scripts (same master prompt)

- **Exam prep** (`/exam-prep`) — "الاختبارات بعد ٣ أسابيع؟"
- **Packages** (`/tutoring-packages`) — trial class at 30 AED
- **Start today** (`/start-today`) — "ابنك يبدأ أول حصة اليوم"

---

## 6. Rendered video (code-animated, no AI video credits needed)

`aqlam-free-class.mp4` — 1080×1920, 35 s, Latifa voiceover, Arabic headlines + word-by-word subtitles.

Built from `build/scene.html` (canvas animation) and rendered by `build/render.js`:
- `node build/render.js preview 3 12 25` → stills in `build/preview/`
- `node build/render.js video` → re-renders the MP4 (needs Playwright + ffmpeg)

Scene times, headlines and subtitle phrases are at the top of `scene.html` (`T`, `head(...)`, `PH`).
