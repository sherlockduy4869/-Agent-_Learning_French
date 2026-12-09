---
description: Create a one-topic grammar drill on compound relative pronouns (lequel, auquel, duquel, dont vs duquel, qui vs lequel for people, ce à quoi), no level, basic to advanced uses: 20 MCQs, 20 min, using the grammar-drill-builder agent
argument-hint: [sub-skill focus, context theme or instructions]
---

Arguments received: `$ARGUMENTS`

Topic folder: `Grammar_Drills/Relatifs-composes/` (syllabus: `Grammar_Drills/Relatifs-composes/syllabus.md`). Drills have no level.

1. Launch the subagent `grammar-drill-builder` with the Agent tool. The prompt passes on:
   - the topic folder `Relatifs-composes`,
   - the arguments (sub-skill to focus on, context theme, instructions) as is, or "no special instructions",
   - the instruction to read `Grammar_Drills/Relatifs-composes/syllabus.md` first and to follow its workflow through to a passing
     build (`--test`) and to open the page,
   - the output location: today's folder `Grammar_Drills/Relatifs-composes/<DD-MM-YYYY>/` (create it if needed), with the files
     `Relatifs-composes_NNN.data.js` and the generated `Relatifs-composes_NNN.html`, where `NNN` = next 3-digit number in that
     folder (`001` for the first drill of the day, then `002`…; a new day starts again at `001`),
   - the reminder that its report must not contain any answer.
2. Once the agent is done, give the user a short summary in English: folder and file paths, the sub-skills covered,
   the build/test result, any remaining warnings. Never reveal the items, answers or traps.
