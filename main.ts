// The Funniest One-Line Excuse Your Printer Gave for Jamming Again
// Brief: exactly one line, English, <=160 chars, printer's first-person voice,
// excuse for jamming at the worst moment, concrete petty detail, punchline
// in the back half, no title, no quotes around the whole line.
//
// Scoring: each candidate /25 = punchline + specificity + voice + clarity
// + compression (each /5). I want the joke to land late, the detail to be
// unmistakably a printer detail, and the speaker to sound smug, not broken.
//
// Family A — Deadline-smeller: the printer senses panic and feeds on it.
// A1 "I jammed on page 19 of 20 because I smelled your 9 a.m. deadline and we both needed the drama."
//    5+5+5+5+4 = 24/25. Page count + deadline + shared-blame punchline.
// A2 "I didn't jam, I paused on page 19 to watch you realize the meeting starts in six minutes."
//    5+5+5+5+4 = 24/25. Voyeur printer; very visual, slightly less excuse-like.
// A3 "Sorry, your thesis was due in ten minutes, so naturally I chose this exact page to die on."
//    4+4+4+5+4 = 21/25. Clear, but "die on" is a borrowed idiom doing the work.
// A4 "I could smell the interview in an hour, so I ate your resume's only good copy."
//    4+5+4+5+4 = 22/25. "Ate" is great printer violence; stakes slightly niche.
// A5 "You printed at 8:57 for a 9:00 meeting; I simply matched your energy."
//    4+5+5+5+5 = 24/25. Tightest of all; punchline is a familiar meme phrase.
//
// Family B — Ink liar: cyan is "empty" and everyone knows it isn't.
// B1 "I'm not jammed, cyan is 'empty' again, just like it was for your black-and-white boarding pass."
//    4+5+5+4+3 = 21/25. True to life, but explains itself a beat too long.
// B2 "I jammed because cyan ran out, which is legally binding even for a page with no blue."
//    4+5+4+5+4 = 22/25. "Legally binding" is a nice petty escalation.
// B3 "Magenta says hi, yellow says hi, cyan has filed for divorce and taken page 3 hostage."
//    5+4+5+4+4 = 22/25. Funniest image here; jam excuse is only implied.
// B4 "I would finish, but I need cyan to print your entirely black text, apparently."
//    4+4+5+5+4 = 22/25. Deadpan "apparently" carries it; setup is well-worn.
// B5 "My ink is fine; my willingness to help before coffee is what's empty."
//    3+3+5+5+5 = 21/25. Cute voice, but coffee is human, not printer-specific.
//
// Family C — Page-count petty: dying at 99% is a choice, not a fault.
// C1 "I jammed on the signature page because even I know you should've sent this yesterday."
//    5+5+5+5+4 = 24/25. Signature page = worst page; judgment lands late.
// C2 "Page 1 was fine, page 2 was fine, page 20 was where I remembered I hate you a little."
//    4+5+5+5+4 = 23/25. Lovely rhythm; "a little" softens the punch.
// C3 "I stopped one page from done so you'd have to reprint all twenty, like last Tuesday."
//    4+5+5+5+4 = 23/25. "Last Tuesday" implies a long, petty history.
// C4 "I folded your last page into origami because a flat failure felt too honest."
//    4+4+5+4+4 = 21/25. Pretty, but origami is effort, not an excuse.
// C5 "I jammed at 99% because completion is a privilege you haven't earned."
//    4+3+5+5+5 = 22/25. Smug and short; 99% is a screen detail, not paper.
//
// Family D — Tray / emotional labour: the printer has feelings and HR.
// D1 "The paper tray was full, my heart was empty, and your deadline was right there."
//    3+4+5+4+4 = 20/25. Poetic, punchline is only a shrug.
// D2 "I jammed because you only touch me when you're panicking, and honestly, it hurts."
//    4+3+5+5+4 = 21/25. Relatable neglect joke; little printer mechanics.
// D3 "HR said I can't quit, so I crumpled your contract and called it a boundary."
//    5+5+5+5+4 = 24/25. Modern-workplace punchline, contract = worst moment.
// D4 "I'm not broken, I'm unionizing, and page 7 is our first picket sign."
//    4+4+5+5+4 = 22/25. Charming; "our" muddies who else is on strike.
// D5 "You loaded me with the cheap paper again, so I returned it as confetti."
//    4+4+5+5+4 = 22/25. Satisfying revenge; cheap paper is a real cause though.
// D6 "I jammed to save you from that typo on page 2, you're welcome, ungrateful."
//    4+4+5+4+4 = 21/25. Hero complex is funny; typo rescue dilutes the jam.
//
// Pairwise tournament, top five (A1, A2, A5, C1, D3), judged on: does it
// read as an *excuse*, is the worst moment concrete, does the last clause
// reframe everything before it?
//   A1 vs A2: A2's voyeur pause is vivid, but A1 actually excuses the jam
//     and blames both parties. A1 wins.
//   A5 vs C1: A5 is tighter, C1's signature page is the crueller detail
//     and "yesterday" accuses the owner. C1 wins narrowly.
//   D3 vs A1: D3's "boundary" is the freshest single word, but it needs
//     the contract to imply a deadline; A1 states page, deadline and motive
//     in one breath. A1 wins.
//   C1 vs A1 (final): C1 judges procrastination, A1 confesses to creating
//     drama at page 19 of 20 — confession beats judgment for a printer
//     excuse, and the shared "we both" makes the owner complicit. A1 wins.
//
// Three compressions of A1:
//   v1 "I jammed on page 19 of 20 because I could smell your 9 a.m. deadline, and frankly, we both needed some drama."
//      112 chars. "Could" and "frankly" and "some" are all throat-clearing.
//   v2 "I jammed on page 19 of 20 because I smelled your 9 a.m. deadline and we both needed the drama."
//      94 chars. Every word earns its place; punchline still in back half.
//   v3 "I jammed on page 19 of 20 — smelled your 9 a.m. deadline, we both needed drama."
//      82 chars. Shorter, but drops the subject and sounds like a headline.
// Winner: v2, at 94 chars (inside the 75–110 target, well under 160).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I jammed on page 19 of 20 because I smelled your 9 a.m. deadline and we both needed the drama.";

if (entry.length > 160) {
  throw new Error(`entry too long: ${entry.length} chars (max 160)`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
