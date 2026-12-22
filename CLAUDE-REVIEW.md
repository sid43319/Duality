# Independent review request for Claude Code

Please review the current local HEAD of Duality as a second reviewer. Work read-only. Read AGENTS.md, SCORING.md and the last ten commits. The owner has already synced this checkout. Skip pulling, editing, staging, committing, pushing, deploying and installing anything. Report the HEAD hash so Codex can match your findings.

Review src/modelV3.ts, src/data/v3/, the corresponding src/data/cast/ entries, tools/check-v3.mjs and tools/audit-moments.mjs. You can run npm run test:v3 and node tools/audit-moments.mjs. Restrict your review to the 21 migrated characters. Do not start the next universes.

1. Independently evaluate Zuko, Iroh, Snape and Dumbledore. Trace each proposed label to specific decisions. Find counterexamples where the same rules would misclassify another character. Check whether early turnaround can be triggered by a single outlier.
2. Audit scene selection, especially Iroh before the siege ended, ordinary choices by Hermione, Harry's split continuities and Snape's treatment of students. Distinguish a missing perspective from an appropriate defining outlier. Verify any proposed canon additions against reliable sources and cite the book chapter or episode. Flag uncertainty. Keep the current moment budgets in mind.
3. Check for overlapping identity rules, double counting, chronology errors, forced choices, and sensitivity to removing scenes or varying impact. Test whether the labels describe Yoda's self-defense and Maul's rescue fairly.
4. Return up to five findings ordered by importance, each with file and line, evidence, a proposed fix and a regression test. Separate bugs from editorial judgments. End with your recommendation on whether to proceed to the next migration. Do not write a patch. Return the review in chat for the owner to relay to Codex.
