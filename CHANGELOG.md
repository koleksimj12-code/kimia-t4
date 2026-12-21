# Changelog

## 1.15.0
- Redesign: new 5-tab layout (Home, Learn, Practise, Labs, Me) with one consistent visual system.
- Home is now a compact dashboard: profile and level, today's actions, quick practice, chapter list.
- Learn holds chapters and study aids; Practise holds reviews, tests, exams and memorising tools; Labs groups virtual labs, chemical bonds and simulations; Me is settings, progress and backup.
- Duplicate entry points removed. Progress, profiles and backups are unchanged.

## 1.14.1
- Adding a profile while the current one is still unnamed now names that profile and keeps all its existing progress (no empty second profile).

## 1.14.0
- Profiles: first-run welcome, profile bar on Home, a profile page (name, avatar, school, SPM goal) and several students per device, each with their own progress.
- Progress safety: schema versioning with migrations, automatic safety copy before every update, rolling copy, rescue of unreadable data, persistent-storage request, full backup bundle and merge-only restore. The default profile keeps the original storage key, so existing progress is untouched.
- Smart review: spaced repetition for element symbols, ions, compounds and key terms (Again / Good / Easy, up to 10 new cards a day, due count on Home).
- Bonding comparison lab: virtual tests (melting point, conductivity, solubility), property sorting, mystery substance.
- Ask why: after every answer, explain-it-back, key terms used, related animation and one more similar question.
- Revision packs: printable or downloadable (works offline) summaries by chapter with reference tables and your weak questions; offline status card.

## 1.13.0
- "Predict first" prompts in the pH, titration and rate labs (toggle in each lab; 1 XP per correct prediction, capped at 5 per day).
- New Salt preparation lab: 9 salts, three methods (acid + solid, titration, precipitation), reactant checks with reasons, ordered procedure with apparatus pictures, equation marking, quiz; 8 marks per salt.
- New Dot-and-cross builder: 15 ionic and covalent compounds built electron by electron with undo, hints and octet/duplet check.
- Equation checker now also accepts ASCII charges such as Pb2+ and I-.

## 1.12.0 – 2026-12-20
- Structured and calculation questions with step marking: 38 SPM-style questions (154 marks) across Bab 2–8. Numeric steps accept equivalent forms (6.02×10^23, 6.02e23) and give follow-through (ECF) marks when later steps correctly use an earlier wrong answer; common slips (e.g. forgetting cm³ → dm³) get a specific tip. Written answers are marked against a keyword mark scheme and can be corrected by tick-boxes. Chemical equations are checked for formulae and balancing, with a symbol palette for subscripts, charges and arrows. XP is awarded for each new mark (best score only), plus a bonus for full marks. Reachable from Home and each chapter page.

## 1.11.0 – 2026-12-20
- Periodic table explorer in the Lab: tap any of 118 elements (default view: elements 1–36) for electron arrangement with an animated shell diagram, group, period, protons/neutrons/electrons, state, common ion and facts. Colour by category, physical state, valence electrons or atom size; search by name, symbol or number; trend explorer (Group 1, 17, 18, Period 3, transition elements) with bar charts and explanations; 5-question table challenge (+5 XP daily).

## 1.10.0 – 2026-12-20
- Three interactive virtual labs in the Lab tab: pH and indicators (five indicators, ion view, mystery-solution mission), virtual titration (burette, drop-by-drop, end-point recording, live pH curve, concentration calculation with working), and rate of reaction (concentration, temperature, size, catalyst; gas-volume graphs, rate-at-a-time tangent, fair-test detection, XP for exploring each factor).

## 1.9.0 – 2026-12-20
- 24 new animated explainers (30 in total), covering atom models, isotopes, diffusion, cooling curve, mole/Avogadro, empirical formula, Group 18/1/17, Period 3, MgCl₂, double/triple bonds, conductivity, melting points, metallic bonding, strong/weak acids, pH scale, neutralisation, standard solution, acid reactions, salt preparation, rate graphs, factors and alloys.
- Explainers now appear inside the chapters: a card on each related topic page, a collapsible list on each chapter page, and a link under a wrong answer when a matching animation exists. The hub groups animations by chapter.
- Voice script covers all 30 animations; re-run `python tools/make-voice.py` to generate only the 125 new clips.

## 1.8.0 – 2026-12-19
- Optional natural Malay narration for the animated explainers: plays recorded neural-voice clips from audio/ when present (speaker button to mute, remembers the choice, animation waits for each spoken line, speed control applies). Without audio/ the app is unchanged.
- tools/export-captions.js + tools/make-voice.py generate the 38 clips (free, one command); docs/VOICE-SETUP.md has the steps.
- Service worker now answers audio range requests from the cache (needed by Safari/iOS).

## 1.7.0 – 2026-12-19
- New: six animated explainers (24–40 s) with play/pause, replay, speed, scrub bar and tap-to-jump steps: states of matter and heating curve, ionic bond (electron transfer), covalent bond (sharing), titration with live pH curve, collision theory, catalysts and activation energy.
- Each explainer has Malay captions and a one-question check; small XP for finishing and answering correctly (once each). Respects reduced-motion settings.

## 1.6.0 – 2026-12-17
- New: Flashcards (flip, got it / again) and Matching game (timed pairs, stars, best time) for revision.
- Decks: key terms for each chapter or all chapters, element symbols and names, ions and formulae, compounds and formulae; either direction.
- Small daily XP cap so games cannot be farmed; progress syncs with the optional login.

## 1.5.0 – 2026-12-17
- New Lab: Mole calculator & converter (mass ↔ moles ↔ particles ↔ gas volume) with formula parsing, step-by-step working, mole-map figure, atoms-per-element, room/STP molar volume, and a practice mode.

## 1.4.0 – 2026-12-17
- Rewards: bronze/silver/gold badges per chapter, progress certificate (PNG / print), optional weekly goal with bonus XP.
- 60-second quickfire challenge (true/false + multiple choice) with combo and personal best.
- One-page formula & key-terms sheet for each chapter (in-app page, print, and PDF in assets/sheets).
- "Common mistakes" list per chapter and "Why is this wrong?" explanations for every wrong MCQ option (293 questions).
- Fixed a question (b7n1q11) that had two correct options; removed option-letter references from explanations.

## 1.3.2 – 2026-12-16
- Compatibility: removed regex look-behind (older iPhones), colour fallbacks, iOS input zoom/autocorrect fixes, safe-area (notch) support, landscape and tablet layouts, friendly message for very old browsers. Tested on 13 device profiles.

## 1.3.1 – 2026-12-16
- Layout: equation, shell controls, buttons, settings and stat labels kept on a single row (tested 320-390 px).

## 1.3.0 – 2026-12-16
- Labs: live explanations in point form, figures (atom balance scale, electron-shell meter, energy distribution graph) and an experiment results table.

## 1.2.0 – 2026-12-16
- Credits, disclaimer ("unofficial study aid, based on DSKP KSSM") and Privacy pages.
- Optional free login + cloud sync (Firebase) with safe merge of progress; guide in docs/CLOUD-SETUP.md.
- Optional anonymous visit counts (GoatCounter), off by default.
- Accessibility: skip link, visible focus, text size setting, reduced motion, language tags.
- Favicon, home-screen icon and share preview image; version shown on About page.
- Lessons shown in point form; solid professional colours; compact header.

## 1.1.0 – 2026-12-15
- Practice / skip / mastery card moved out of the reading area; chapter colours and icons.

## 1.0.0 – 2026-12-14
- First release: 8 chapters, 44 topics, 545 questions, spaced review, exams, 3 labs, offline PWA.
