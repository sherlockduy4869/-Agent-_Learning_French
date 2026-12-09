---
description: Create a one-topic grammar drill on opposition and concession (mais, alors que, bien que, même si, malgré, pourtant, avoir beau, quoi que, si… que), no level, basic to advanced uses: 20 MCQs, 20 min, using the grammar-drill-builder agent
argument-hint: [sub-skill focus, context theme or instructions]
---

Arguments received: `$ARGUMENTS`

Topic folder: `Grammar_Drills/Opposition-concession/` (syllabus: `Grammar_Drills/Opposition-concession/syllabus.md`). Drills have no level.

1. Launch the subagent `grammar-drill-builder` with the Agent tool. The prompt passes on:
   - the topic folder `Opposition-concession`,
   - the arguments (sub-skill to focus on, context theme, instructions) as is, or "no special instructions",
   - the instruction to read `Grammar_Drills/Opposition-concession/syllabus.md` first and to follow its workflow through to a passing
     build (`--test`) and to open the page,
   - the output location: today's folder `Grammar_Drills/Opposition-concession/<DD-MM-YYYY>/` (create it if needed), with the files
     `Opposition-concession_NNN.data.js` and the generated `Opposition-concession_NNN.html`, where `NNN` = next 3-digit number in that
     folder (`001` for the first drill of the day, then `002`…; a new day starts again at `001`),
   - the reminder that its report must not contain any answer.
2. Once the agent is done, give the user a short summary in English: folder and file paths, the sub-skills covered,
   the build/test result, any remaining warnings. Never reveal the items, answers or traps.
