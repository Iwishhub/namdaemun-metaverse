# Game music

`dasibom/make.py OUTDIR` builds the band-only 다시봄 song (136 bpm, 24 bars) from separate stems.
Needs `apt install fluidsynth fluid-soundfont-gm ffmpeg` and `pip install numpy scipy mido`. The sampled instruments are FluidR3 GM (MIT).

Sung version (`dasibom/sing/`): ACE-Step 1.5 XL turbo (MIT), "cover" task with the band version as the guide, so bars and tempo stay put.
1. Weights: Hugging Face `ACE-Music/acestep-v15-xl-turbo-diffusers` into `m/`; `tokenizer_weights.py` fetches the audio tokenizer it lacks (`tok.safetensors`).
2. `guide.py` mixes the stems with the tune up front (paths at the top are from the session that made it); `sing.py job.json` sings (put the text of `lyrics.txt` in `lyrics`). About 2 to 4 minutes a take on 4 CPU cores.
3. `check.py` reports the words heard (Whisper in `w/`), beat offset and level per bar. Keep lyrics to four short lines per eight bars; more get slurred or shifted.
4. `finish.py take.wav out.wav LEAD_MS` lines up the first beat; `page.py` builds the listening page.
v3 uses seed 31, cover strength 0.75, lead 10 ms.
