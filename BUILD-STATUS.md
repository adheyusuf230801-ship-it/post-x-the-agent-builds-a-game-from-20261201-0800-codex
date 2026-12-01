# Build status

Concept: Comet Courier, a neon arcade game about collecting eight stars with three hearts. The planned video opens with the game prompt, shows a code-typing replay of the actual source, shows real demo gameplay, and ends with the official make.fun referral card carrying `pe031vr5`.

## Completed in this session

- Wrote `game.html`, a standalone vanilla JavaScript game with no external assets or libraries, a self-playing `?demo=1` mode, and `?shot=hero` / `?shot=win` still hooks.
- Wrote `main.ts` and revised it twice: repository-relative override paths, then error handling and same-path handling.
- Wrote the placeholder `POST.json`, `README.md`, MIT `LICENSE`, `.makefun/owner.json`, and exact caption in `POST-TEXT.txt`.
- Ran `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` and verified `out/POST.json` matches `POST.json` byte for byte.
- Checked source syntax. Simulated sixty seconds of demo logic with a stubbed canvas, observing a loss and continued animation. Verified both still hooks set `window.__shotReady`. This was not a real browser render.

## Blocked in this environment

- Both `https://make.fun/press/manifest.json` and `https://make.fun/press/llms.txt` failed to fetch: `curl: (7) Failed to connect to hatch-egress-proxy port 3128`. No official end card was downloaded or substituted.
- The initial Chrome startup required Hatch's WebGL policy flags; the capture script was updated to use the policy file and SHA-256 exactly as the provided helper does. The next startup failed with `crashpad ... setsockopt: Operation not permitted (1)`. Live capture attempts stopped.
- The provided `shoot-file.mjs` helper also failed at startup with `spawnSync /bin/sh EPERM`. Still capture attempts stopped.
- No gameplay capture or verified video was produced. `video.mp4` does not exist, so duration, size, stream checks, and extracted-frame checks cannot be reported.
- The browser load/no-page-errors check remains unverified.

Nothing was posted to X, submitted, committed, or pushed. Yusuf must retain the placeholder until he has posted a finished native video; after posting, the real post URL belongs in `POST.json`. The entry is not ready to post yet.

The kit was only read and was not copied into the entry files. Keep it outside any eventual GitHub commit. Preserve the original harness transcript for the later transcript bundle; this status file is not a replacement for that transcript.

## Video

Completed in the video session on 2026-12-01; this resolves the earlier environment blockers recorded above.

- Output: `video.mp4` at the repository root; 64.000 seconds; 4,724,944 bytes (4.72 MB).
- ffprobe verified 1920×1080 H.264 video and AAC audio, both 64 seconds, under the 140-second limit.
- Fetched the current official press manifest and llms.txt in this session. Downloaded the original 16:9 transparent card and badge into `production/` and verified their SHA-256 hashes against the manifest.
- Added `--disable-crashpad` to `production/capture.mjs` and captured with `/opt/meta-chromium/chrome` through CDP: hero hook ready, `hero.png` present, 295 gameplay frames spanning 39.78 seconds, and `page-errors.json` is `[]` (zero errors).
- Video sequence: prompt (0–8 s), real game.html source typing replay (8–20 s), captured gameplay (20–64 s), official referral end card over the last 2.5 seconds.
- Official badge visible from frame zero until the card starts at 61.5 s. Card compositing follows the press recipe: libvpx-vp9 alpha, sigma-28 blur and saturation 0.35 easing in over 0.8 s, white caret cover, and `pe031vr5` at x432, centered on y733, 62px JetBrains Mono Bold, ink #191419 after field rest. Final valid composite held for the last 0.1 seconds to prevent a card EOF gap.
- Extracted and visually checked prompt, working, gameplay, first, and final frames in `production/verify/`. Final frame visibly shows the official card and `pe031vr5` in its white field.
- Re-ran `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`; succeeded. `cmp POST.json out/POST.json` passed byte for byte.
- Game, entrypoint, caption, README, license, owner file, and POST.json were not rewritten. Nothing posted to X, submitted, committed, or pushed.
