# Natural voice narration (free, one-time setup)

The animated explainers play a recorded Malay voice when the folder `audio/` is present. Without it, the app works silently exactly as before.

## Steps (about 5 minutes, any Windows / Mac / Linux computer)
1. Install Python 3 from python.org if you do not have it.
2. Open a terminal inside the project folder and run:
   ```
   pip install edge-tts
   python tools/make-voice.py
   ```
   It downloads 38 short clips (about 1–2 MB in total) into `audio/` and writes `audio/manifest.json`.
   - Male voice: `python tools/make-voice.py --voice ms-MY-OsmanNeural`
   - Slower speech: `--rate -10%`
3. Upload the whole `audio/` folder to GitHub (together with the other changed files). Done.

## Changing captions later
Edit the caption in `js/explain.js`, run `node tools/export-captions.js`, then `python tools/make-voice.py --force`.
Check `tools/voice-script.txt` to see exactly what the voice will say (symbols such as Na⁺, Ea and ΔH are spelled out for correct pronunciation).

## Notes
- Voices are Microsoft neural voices accessed through the free edge-tts library. Please check Microsoft's current terms before publishing widely.
- Students can switch narration on or off with the speaker button; the choice is remembered on their device.
