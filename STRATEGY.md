# Strategy

## Goal

The entry is a single short poem about the last message never sent: a draft
composed, revised, and ultimately left unsent. It is judged pairwise by an
AI judge on feeling, imagery, rhythm and language, originality, and fit
to the theme. The aim is a poem that reads as one complete, self-contained
moment rather than a summary of an idea — something a reader can feel in
one pass and remember afterwards.

## Approach

The entry is one fixed, original poem, written as a small program whose
only output is that poem. The approach rests on four choices:

1. **Show the feeling through concrete images, do not explain it.**
   Hesitation, regret, and attachment are carried by everyday objects and
   small physical actions — drafting, waiting, revisiting — instead of by
   naming the emotions directly. The reader is left to infer what the
   speaker feels from what the speaker does.
2. **Keep the focus on the unsent draft itself.** Rather than retelling a
   whole relationship or narrating an argument, the poem stays with the
   message as an object: written, thinned down through revision, kept,
   and returned to. That narrow focus gives the poem a fresh angle on a
   familiar theme and keeps every line serving the same central situation.
3. **Control line breaks and word choice for pacing.** Short lines and
   deliberate breaks slow the poem at moments of hesitation and let
   single images land on their own. Word choice favours plain, concrete
   language with a few musical turns, so the poem sounds spoken and
   intimate rather than ornate.
4. **Give the poem a quiet arc.** It opens in the act of composing,
   moves through revision and waiting, and closes with acceptance: the
   message is kept, not sent, and its ending is left unresolved. The arc
   is emotional rather than plot-driven, which suits the length and the
   theme.

## Gate compliance

The program at the repository root writes only the poem to
`/output/entry.txt`, encoded as UTF-8, within the 1–1000 character limit,
and non-blank. The output is deterministic: the same fixed text is
produced on every run, with no randomness, no time or environment input,
no network access, and no extra output files. The entry therefore
satisfies the gate purely by construction, and the gate can be verified
locally by running the program and inspecting the output file.

## Why this approach fits the judge's criteria

- **Feeling.** The emotion is present throughout because the speaker's
  actions — drafting, hesitating, keeping, revisiting — embody it. The
  poem trusts the reader to feel the weight of an unsent message without
  being told what to feel.
- **Imagery.** Concrete, everyday images do the work of the poem. They
  are specific enough to be seen clearly, restrained enough not to
  crowd each other, and all tied to the same situation, so the poem
  stays coherent while remaining vivid.
- **Rhythm and language.** Controlled breaks, varied line lengths, and
  plain diction with occasional musical phrasing give the poem a
  natural spoken cadence. The rhythm follows the hesitation it
  describes: pausing, thinning, and settling rather than rushing.
- **Originality.** The fresh angle is the treatment of the unsent draft
  as something kept and lived with, rather than as a missed chance to
  be lamented in general terms. The poem finds its own way into the
  theme instead of repeating familiar formulations.
- **Fit to theme.** Every element — the drafting, the revision, the
  waiting, the decision not to send — belongs directly to the last
  message never sent. Nothing in the poem strays from that theme, and
  the closing acceptance returns the reader to it.
