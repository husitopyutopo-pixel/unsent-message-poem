// Gate: writes one poem as plain UTF-8 text, 1-1000 characters,
// non-blank, to /output/entry.txt.
// Deterministic: same output on every run, no network, no extra files.
// Judge criteria aimed at: a poem about the last message never sent, where the
// feeling of the unsent message is felt through imagery and rhythm, not explained.
// Craft: concrete imagery, musical language, and originality over summary.
// Determinism: fixed poem string only; no randomness, no network, no time or env input.
import fs from "node:fs";

const poem = `I wrote it at 2 a.m., thumb hovering,
the way you hold a match before the wind decides.

I'm sorry — no. I miss you — no.
Each version thinner than the last,
until only the cursor blinked, patient as a porch light
for someone who had already gone inside.

The words stayed where I left them,
folded in the blue glow of the phone,
a letter with no envelope, a key
cut for a door that changed its lock.

It learned to wait better than I did.
No read receipt. No three dots.
Only my own name at the top of the thread,
asking a silence to answer back.

It keeps company with my other almosts —
the call never made, the knock never answered,
a quiet shelf of endings I visit alone.

Some nights I still open it.
Not to send it. Just to read
what the braver version of me almost said,
then close the screen like a book
and let the dark keep the ending.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", poem + "\n", "utf8");
