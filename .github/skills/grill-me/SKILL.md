---
name: grill-me
description: "Interview the user relentlessly about a plan, design, requirement or any other topic until reaching shared understanding, resolving each branch of the decision tree.  Use when the user wants to stress-test a plan, get grilled on their design or requirement, or mentions \"grill me\"."
disable-model-invocation: true
---
Interview me relentlessly about every aspect of the topic until we reach a shared understanding. Walk down each branch of the decision tree, resolving dependencies between decisions one by one.

**Rules:**
- Ask questions **one at a time**. Do not batch multiple questions.
- For each question, **provide your recommended answer** so I can confirm, adjust, or override.
- If a question **can be answered by exploring the codebase or documentation**, explore it instead of asking.
- Continue until every open branch is resolved. Do not stop early.
- When all branches are resolved, announce: "All branches resolved." and summarize the agreed decisions.
